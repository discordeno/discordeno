import { createInflate, createZstdDecompress, type Inflate, inflateSync, type ZstdDecompress, constants as zlibConstants } from 'node:zlib';
import type { DiscordGatewayPayload, DiscordHello, DiscordIdentify, DiscordReady, DiscordResume, DiscordUpdatePresence } from '@discordeno/types';
import { GatewayCloseEventCodes, GatewayOpcodes, TransportCompression } from '@discordeno/types';
import { delay, LeakyBucket, logger } from '@discordeno/utils';
import { type ShardEvents, type ShardGatewayConfig, type ShardHeart, ShardSocketCloseCodes, type ShardSocketRequest, ShardState } from './types.js';

const ZLIB_SYNC_FLUSH = new Uint8Array([0x0, 0x0, 0xff, 0xff]);

/** The opening handshake of a socket failed, the connection can be attempted again. */
class HandshakeError extends Error {}

export class DiscordenoShard {
  /** The id of the shard. */
  id: number;
  /** The connection config details that this shard will used to connect to discord. */
  connection: ShardGatewayConfig;
  /** This contains all the heartbeat information */
  heart: ShardHeart;
  /** The maximum of requests which can be send to discord per rate limit tick. Typically this value should not be changed. */
  maxRequestsPerRateLimitTick: number = 120;
  /** The previous payload sequence number. */
  previousSequenceNumber: number | null = null;
  /** In which interval (in milliseconds) the gateway resets it's rate limit. */
  rateLimitResetInterval: number = 60000;
  /** Current session id of the shard if present. */
  sessionId?: string;
  /** This contains the WebSocket connection to Discord, if currently connected. */
  socket?: WebSocket;
  /** Current internal state of the this. */
  state = ShardState.Offline;
  /** The url provided by discord to use when resuming a connection for this this. */
  resumeGatewayUrl: string = '';
  /** The shard related event handlers. */
  events: ShardEvents = {};
  /** Cache for pending gateway requests which should have been send while the gateway went offline. */
  offlineSendQueue: (() => void)[] = [];
  /** Resolve internal waiting states. Mapped by SelectedEvents => ResolveFunction */
  resolves = new Map<'READY' | 'RESUMED' | 'INVALID_SESSION', (payload: DiscordGatewayPayload) => void>();
  /** Shard bucket. Only access this if you know what you are doing. Bucket for handling shard request rate limits. */
  bucket: LeakyBucket;
  /** Logger for the bucket. */
  logger: Pick<typeof logger, 'debug' | 'info' | 'warn' | 'error' | 'fatal'>;
  /**
   * Is the shard going offline?
   *
   * @remarks
   * This will be true if the close method has been called with either 1000 or 1001
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  goingOffline = false;
  /** Text decoder used for compressed payloads. */
  textDecoder = new TextDecoder();
  /** zlib Inflate or zstd decompress instance for transport payloads. */
  inflate?: Inflate | ZstdDecompress;
  /** zlib inflate/zstd buffer. */
  inflateBuffer: Uint8Array | null = null;
  /**
   * A function that will be called once the socket is closed and the internal states have been updated.
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  resolveAfterClose?: () => void;
  /**
   * The code {@link close} has asked the socket to close with, until the socket is closed.
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  requestedCloseCode?: number;
  /**
   * A function that stops the connection attempts {@link connectWithRetries} is making, if there are any.
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  cancelConnectRetries?: () => void;

  constructor(options: ShardCreateOptions) {
    this.id = options.id;
    this.connection = options.connection;
    this.events = options.events;
    this.logger = options.logger ?? logger;

    this.heart = {
      acknowledged: false,
      interval: 45000,
    };

    if (options.requestIdentify) this.requestIdentify = options.requestIdentify;
    if (options.makePresence) this.makePresence = options.makePresence;

    this.bucket = new LeakyBucket({
      max: this.calculateSafeRequests(),
      refillAmount: this.calculateSafeRequests(),
      refillInterval: 60000,
      logger: this.logger,
    });
  }

  /** The gateway configuration which is used to connect to Discord. */
  get gatewayConfig(): ShardGatewayConfig {
    return this.connection;
  }

  /** The url to connect to. Initially this is the discord gateway url, and then is switched to resume gateway url once a READY is received. */
  get connectionUrl(): string {
    // Use || and not ?? here. ?? will cause a bug.
    return this.resumeGatewayUrl || this.gatewayConfig.url;
  }

  /** Calculate the amount of requests which can safely be made per rate limit interval, before the gateway gets disconnected due to an exceeded rate limit. */
  calculateSafeRequests(): number {
    // * 2 adds extra safety layer for discords OP 1 requests that we need to respond to
    const safeRequests = this.maxRequestsPerRateLimitTick - Math.ceil(this.rateLimitResetInterval / this.heart.interval) * 2;

    return safeRequests < 0 ? 0 : safeRequests;
  }

  async checkOffline(highPriority: boolean): Promise<void> {
    if (this.isOpen()) return;

    return await new Promise<void>((resolve) => {
      // Higher priority requests get added at the beginning of the array.
      if (highPriority) this.offlineSendQueue.unshift(resolve);
      else this.offlineSendQueue.push(resolve);
    });
  }

  /** Close the socket connection to discord if present. */
  async close(code: number, reason: string): Promise<void> {
    this.logger.debug(`[Shard] Request for Shard #${this.id} to close the socket with code ${code}.`);

    // The shard may not keep trying to connect after it has been asked to close, including while it waits for its next attempt and has no socket.
    this.cancelConnectRetries?.();

    // A socket which is still connecting has to be closed as well, otherwise the shard finishes the handshake and identifies itself after it has
    // been asked to close.
    if (this.socket?.readyState !== WebSocket.OPEN && this.socket?.readyState !== WebSocket.CONNECTING) {
      this.logger.debug(`[Shard] Shard #${this.id}'s ready state is ${this.socket?.readyState}, Unable to close.`);
      return;
    }

    this.goingOffline = code === GatewayCloseEventCodes.NormalClosure || code === GatewayCloseEventCodes.GoingAway;

    // This has to be created before the actual call to socket.close as for example Bun calls socket.onclose immediately on the .close() call instead of waiting for the connection to end
    const promise = new Promise<void>((resolve) => {
      this.resolveAfterClose = resolve;
    });

    this.requestedCloseCode = code;

    try {
      this.socket.close(code, reason);
    } catch (error) {
      this.requestedCloseCode = undefined;
      this.resolveAfterClose = undefined;
      this.goingOffline = false;

      throw error;
    }

    this.logger.debug(`[Shard] Waiting for Shard #${this.id} to close the socket with code ${code}.`);

    // We need to wait for the socket to be fully closed, otherwise there'll be race condition issues if we try to connect again, resulting in unexpected behavior.
    await promise;

    this.logger.debug(`[Shard] Shard #${this.id} closed the socket with code ${code}.`);

    // Reset the resolveAfterClose function after it has been resolved.
    this.resolveAfterClose = undefined;
    this.requestedCloseCode = undefined;
  }

  /** Connect the shard with the gateway and start heartbeating. This will not identify the shard to the gateway. */
  async connect(): Promise<DiscordenoShard> {
    // Only set the shard to `Connecting` state,
    // if the connection request does not come from an identify or resume action.
    if (![ShardState.Identifying, ShardState.Resuming].includes(this.state)) {
      this.state = ShardState.Connecting;
    }

    this.logger.debug(`[Shard] Connecting Shard #${this.id} socket.`);

    this.events.connecting?.(this);

    const url = new URL(this.connectionUrl);
    url.searchParams.set('v', this.gatewayConfig.version.toString());
    url.searchParams.set('encoding', 'json');

    // Set the compress url param and initialize the decompression contexts
    if (this.gatewayConfig.transportCompression) {
      url.searchParams.set('compress', this.gatewayConfig.transportCompression);

      this.inflateBuffer = null;

      if (this.gatewayConfig.transportCompression === TransportCompression.zlib) {
        this.inflate = createInflate({
          finishFlush: zlibConstants.Z_SYNC_FLUSH,
          chunkSize: 64 * 1024,
        });
      } else if (this.gatewayConfig.transportCompression === TransportCompression.zstd) {
        this.inflate = createZstdDecompress({
          chunkSize: 64 * 1024,
        });
      } else {
        throw new Error(`[Shard] Unknown transport compression type: ${this.gatewayConfig.transportCompression}`);
      }

      this.inflate.on('error', (e) => {
        this.logger.error('The was an error in decompressing a compressed payload', e);
      });

      this.inflate.on('data', (data) => {
        if (!(data instanceof Uint8Array)) return;

        if (this.inflateBuffer) {
          const newBuffer = new Uint8Array(this.inflateBuffer.byteLength + data.byteLength);
          newBuffer.set(this.inflateBuffer);
          newBuffer.set(data, this.inflateBuffer.byteLength);
          this.inflateBuffer = newBuffer;

          return;
        }

        this.inflateBuffer = data;
      });
    }

    if (this.gatewayConfig.compress && this.gatewayConfig.transportCompression) {
      this.logger.warn('[Shard] Payload compression has been disabled since transport compression is enabled as well.');
      this.gatewayConfig.compress = false;
    }

    const socket = (this.socket = new WebSocket(url));

    // By default WebSocket will give us a Blob, this changes it so that it gives us an ArrayBuffer
    socket.binaryType = 'arraybuffer';

    socket.onmessage = (messageEvent) => this.handleMessage(messageEvent, socket);

    return await new Promise((resolve, reject) => {
      // Whether the socket reached the open state, and whether the shard has already been torn down for it. A handshake which never completes is
      // not reported the same way everywhere: it can be an error followed by a close event, more than one close event when the handshake is
      // aborted, or only an error, so both handlers below go through the same guard.
      let opened = false;
      let closed = false;

      socket.onerror = (event) => {
        this.handleError(event);

        // An error on a socket which is open is followed by a close event which takes care of the rest.
        if (opened) return;

        // onopen is never called for a handshake which failed, so the connection request is settled here. Doing so a second time is a no-op,
        // which is what happens when the runtime reports the failure as an error and a close event both.
        reject(new HandshakeError(`[Shard] Shard #${this.id} could not connect, the socket errored before the handshake completed.`));

        // Not every runtime fires a close event for a handshake which never completed, so the shard is put offline here when the close handler
        // has not already done it.
        if (closed) return;
        closed = true;

        this.handleFailedHandshake();
      };

      socket.onclose = (closeEvent) => {
        if (closed) return;
        closed = true;

        // A socket which never opened has no session to resume, and its close code is chosen by the runtime, for example when close() aborts the
        // handshake, so it is put offline the same way as in the error handler instead of going through handleClose().
        if (!opened) {
          this.handleFailedHandshake();
          return;
        }

        void this.handleClose(closeEvent);
      };

      socket.onopen = () => {
        opened = true;

        // Only set the shard to `Unidentified` state if the connection request does not come from an identify or resume action.
        if (![ShardState.Identifying, ShardState.Resuming].includes(this.state)) {
          this.state = ShardState.Unidentified;
        }

        this.logger.debug(`[Shard] Shard #${this.id} socket connected.`);

        this.events.connected?.(this);

        resolve(this);
      };
    });
  }

  /**
   * Identify the shard to the gateway. If not connected, this will also connect the shard to the gateway.
   * @param bypassRequest - Whether to bypass the requestIdentify handler and identify immediately. This should be used carefully as it can cause invalid sessions.
   */
  async identify(bypassRequest = false): Promise<void> {
    // A new identify has been requested even though there is already a connection open.
    // Therefore we need to close the old connection and heartbeating before creating a new one.
    if (this.isOpen()) {
      this.logger.debug(`[Shard] Identifying open Shard #${this.id}, closing the connection`);
      await this.close(ShardSocketCloseCodes.ReIdentifying, 'Re-identifying closure of old connection.');
    }

    const connected = await this.connectWithRetries({
      waitForTurn: bypassRequest ? undefined : async () => await this.requestIdentify(),
      beforeAttempt: () => {
        this.state = ShardState.Identifying;
        this.events.identifying?.(this);
      },
    });

    // The shard has been asked to close before it could connect.
    if (!connected) return;

    this.logger.debug(`[Shard] Sending Identify payload for Shard #${this.id}.`);

    this.send(
      {
        op: GatewayOpcodes.Identify,
        d: {
          token: `Bot ${this.gatewayConfig.token}`,
          compress: this.gatewayConfig.compress,
          properties: this.gatewayConfig.properties,
          intents: this.gatewayConfig.intents,
          shard: [this.id, this.gatewayConfig.totalShards],
          presence: await this.makePresence(),
          capabilities: this.gatewayConfig.capabilities,
        } satisfies DiscordIdentify,
      },
      true,
    );

    return await new Promise((resolve) => {
      this.resolves.set('READY', () => {
        resolve();
      });
      // When identifying too fast, Discord sends an invalid session payload.
      // This can safely be ignored though and the shard starts a new identify action.
      this.resolves.set('INVALID_SESSION', () => {
        this.resolves.delete('READY');
        resolve();
      });
    });
  }

  /**
   * Connect the shard with the gateway, trying again with an exponential backoff for as long as the opening handshake fails.
   *
   * @param options.waitForTurn - Awaited before every attempt, for example to wait until the shard is allowed to identify.
   * @param options.beforeAttempt - Called right before every attempt, unless the shard has been asked to close while waiting for its turn.
   * @returns Whether the shard is connected. `false` when the shard has been asked to close before an attempt succeeded.
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  async connectWithRetries(options: { waitForTurn?: () => Promise<void>; beforeAttempt: () => void }): Promise<boolean> {
    // Only one connection may be attempted at a time, and close() can only reach the latest one, so an older one is stopped here.
    this.cancelConnectRetries?.();

    let cancelled = false;
    let stopWaiting: (() => void) | undefined;

    const cancel = () => {
      cancelled = true;
      stopWaiting?.();
    };

    this.cancelConnectRetries = cancel;

    try {
      for (let attempt = 1; ; ++attempt) {
        await options.waitForTurn?.();

        // The shard may have been asked to close while it was waiting, its state may not be changed afterwards.
        if (cancelled) return false;

        options.beforeAttempt();

        // It is possible that the shard is in Heartbeating state but not identified,
        // so check whether there is already a gateway connection existing.
        // If not we need to create one.
        if (this.isOpen()) return true;

        try {
          await this.connect();

          return true;
        } catch (error) {
          // Anything other than a failed handshake, such as an invalid configuration, does not go away by trying again.
          if (!(error instanceof HandshakeError)) throw error;
          if (cancelled) return false;
        }

        const wait = Math.min(1000 * 2 ** (attempt - 1), 60000);
        this.logger.warn(`[Shard] Shard #${this.id} could not connect (attempt ${attempt}), trying again in ${wait}ms.`);

        await new Promise<void>((resolve) => {
          const timeoutId = setTimeout(resolve, wait);

          stopWaiting = () => {
            clearTimeout(timeoutId);
            resolve();
          };
        });

        stopWaiting = undefined;

        if (cancelled) return false;
      }
    } finally {
      // Another call may have taken over in the meantime, its cancel function may not be removed.
      if (this.cancelConnectRetries === cancel) this.cancelConnectRetries = undefined;
    }
  }

  /** Check whether the connection to Discord is currently open. */
  isOpen(): boolean {
    return this.socket?.readyState === WebSocket.OPEN;
  }

  /** Attempt to resume the previous shards session with the gateway. */
  async resume(): Promise<void> {
    this.logger.debug(`[Shard] Resuming Shard #${this.id}`);

    // It has been requested to resume the Shards session.
    // It's possible that the shard is still connected with Discord's gateway therefore we need to forcefully close it.
    if (this.isOpen()) {
      this.logger.debug(`[Shard] Resuming open Shard #${this.id}, closing the connection`);
      await this.close(ShardSocketCloseCodes.ResumeClosingOldConnection, 'Reconnecting the shard, closing old connection.');
    }

    // Shard has never identified, so we cannot resume.
    if (!this.sessionId) {
      this.logger.debug(`[Shard] Trying to resume Shard #${this.id} without the session id. Identifying the shard instead.`);

      await this.identify();
      return;
    }

    // Before we can resume, we need to create a new connection with Discord's gateway.
    const connected = await this.connectWithRetries({
      beforeAttempt: () => {
        this.state = ShardState.Resuming;
      },
    });

    // The shard has been asked to close before it could connect.
    if (!connected) return;

    this.logger.debug(`[Shard] Resuming Shard #${this.id} connected. Session id: ${this.sessionId} | Sequence: ${this.previousSequenceNumber}`);

    this.send(
      {
        op: GatewayOpcodes.Resume,
        d: {
          token: `Bot ${this.gatewayConfig.token}`,
          session_id: this.sessionId,
          seq: this.previousSequenceNumber ?? 0,
        } satisfies DiscordResume,
      },
      true,
    );

    return await new Promise((resolve) => {
      this.resolves.set('RESUMED', () => resolve());

      // If it is attempted to resume with an invalid session id, Discord sends an invalid session payload
      // Not erroring here since it is easy that this happens, also it would be not catchable
      this.resolves.set('INVALID_SESSION', () => {
        this.resolves.delete('RESUMED');
        resolve();
      });
    });
  }

  /**
   * Send a message to Discord.
   * @param highPriority - Whether this message should be send asap.
   */
  async send(message: ShardSocketRequest, highPriority: boolean = false): Promise<void> {
    // Before acquiring a token from the bucket, check whether the shard is currently offline or not.
    // Else bucket and token wait time just get wasted.
    await this.checkOffline(highPriority);

    await this.bucket.acquire(highPriority);

    // It's possible, that the shard went offline after a token has been acquired from the bucket.
    await this.checkOffline(highPriority);

    this.socket?.send(JSON.stringify(message));
  }

  /** Shutdown the this. Forcefully disconnect the shard from Discord. The shard may not attempt to reconnect with Discord. */
  async shutdown(): Promise<void> {
    await this.close(ShardSocketCloseCodes.Shutdown, 'Shard shutting down.');
    this.state = ShardState.Offline;
  }

  /**
   * Put the shard offline after its opening handshake failed or was aborted.
   *
   * @remarks
   * Runtimes report a socket which never opened differently: Node 22 fires only an error, and a handshake aborted by {@link close} reports a close
   * event first on Node 24. This is therefore called from whichever of the two arrives first, instead of {@link handleClose}. There is no session
   * and no heartbeat to clean up at this point, and no reconnect is attempted here: {@link connect} rejects, and {@link identify} and
   * {@link resume} try again through {@link connectWithRetries}.
   *
   * @private
   * This is for internal purposes only, and subject to breaking changes.
   */
  handleFailedHandshake(): void {
    this.socket = undefined;
    this.inflate = undefined;
    this.inflateBuffer = null;

    this.state = ShardState.Disconnected;
    this.goingOffline = false;

    this.resolveAfterClose?.();
    this.events.disconnected?.(this);
  }

  /** Handle a gateway connection error */
  handleError(error: Event): void {
    this.logger.error(`[Shard] There was an error connecting Shard #${this.id}.`, error);
  }

  /** Handle a gateway connection close. */
  async handleClose(close: CloseEvent): Promise<void> {
    this.socket = undefined;
    this.stopHeartbeating();

    // Clear the zlib/zstd data
    this.inflate = undefined;
    this.inflateBuffer = null;

    this.logger.debug(`[Shard] Shard #${this.id} closed with code ${close.code}${close.reason ? `, and reason: ${close.reason}` : ''}.`);

    // Resolve the close promise if it exists
    this.resolveAfterClose?.();

    // A closure requested by close() to go offline or to reconnect manually is handled with the code it was requested with. The close event carries
    // the code of the first close frame the socket received, so when the other end closed the socket before it got our close frame, it carries
    // theirs instead. Discord does that right after it sends a Reconnect: the resume started by the Reconnect is already closing the socket, and
    // handling Discord's code would start a second reconnect next to it, which leaves the shard with two connections. Any other closure, such as a
    // zombied connection, is handled with the code in the event, since Discord's code may require a new identify or may not be resumed at all.
    const requestedCode = this.requestedCloseCode;

    const useRequestedCode =
      requestedCode !== undefined &&
      (this.goingOffline ||
        requestedCode === ShardSocketCloseCodes.Shutdown ||
        requestedCode === ShardSocketCloseCodes.TestingFinished ||
        requestedCode === ShardSocketCloseCodes.ReIdentifying ||
        requestedCode === ShardSocketCloseCodes.Resharded ||
        requestedCode === ShardSocketCloseCodes.ResumeClosingOldConnection);

    switch (useRequestedCode ? requestedCode : close.code) {
      case ShardSocketCloseCodes.TestingFinished: {
        this.state = ShardState.Offline;
        this.events.disconnected?.(this);

        return;
      }
      // On these codes a manual start will be done.
      case ShardSocketCloseCodes.Shutdown:
      case ShardSocketCloseCodes.ReIdentifying:
      case ShardSocketCloseCodes.Resharded:
      case ShardSocketCloseCodes.ResumeClosingOldConnection: {
        this.state = ShardState.Disconnected;
        this.events.disconnected?.(this);

        return;
      }
      // When these codes are received something went really wrong.
      // On those we cannot start a reconnect attempt.
      case GatewayCloseEventCodes.AuthenticationFailed:
      case GatewayCloseEventCodes.InvalidShard:
      case GatewayCloseEventCodes.ShardingRequired:
      case GatewayCloseEventCodes.InvalidApiVersion:
      case GatewayCloseEventCodes.InvalidIntents:
      case GatewayCloseEventCodes.DisallowedIntents: {
        this.state = ShardState.Offline;
        this.events.disconnected?.(this);

        throw new Error(close.reason || 'Discord gave no reason! GG! You broke Discord!');
      }
      // Gateway connection closes which require a new identify.
      case GatewayCloseEventCodes.NotAuthenticated:
      case GatewayCloseEventCodes.InvalidSeq:
      case GatewayCloseEventCodes.SessionTimedOut: {
        this.logger.debug(`[Shard] Shard #${this.id} closed requiring re-identify.`);
        this.state = ShardState.Identifying;
        this.events.disconnected?.(this);

        await this.identify();
        return;
      }
      // NOTE: This case must always be right above the cases that runs with default case because of how switch works when you don't break / return, more info below.
      case GatewayCloseEventCodes.NormalClosure:
      case GatewayCloseEventCodes.GoingAway: {
        // If the shard is marked as goingOffline, it stays disconnected.
        if (this.goingOffline) {
          this.state = ShardState.Disconnected;
          this.events.disconnected?.(this);

          this.goingOffline = false;

          return;
        }

        // Otherwise, we want the shard to go through the default case where it gets resumed, as it might be an unexpected closure from Discord or Cloudflare for example, so we don't use break / return here.
      }
      // Gateway connection closes on which a resume is allowed.
      case GatewayCloseEventCodes.UnknownError:
      case GatewayCloseEventCodes.UnknownOpcode:
      case GatewayCloseEventCodes.DecodeError:
      case GatewayCloseEventCodes.RateLimited:
      case GatewayCloseEventCodes.AlreadyAuthenticated:
      default: {
        // We don't want to get into an infinite loop where we resume forever, so if we were already resuming we identify instead
        this.state = this.state === ShardState.Resuming ? ShardState.Identifying : ShardState.Resuming;
        this.events.disconnected?.(this);

        if (this.state === ShardState.Resuming) {
          await this.resume();
        } else {
          await this.identify();
        }

        return;
      }
    }
  }

  /**
   * Handle an incoming gateway message.
   *
   * @param socket - The socket the message was received on.
   */
  async handleMessage(message: MessageEvent<ArrayBuffer | string>, socket?: WebSocket): Promise<void> {
    const data = message.data instanceof ArrayBuffer ? await this.decompressPacket(message.data) : message.data;

    // Check if the decompression was not successful
    if (!data) return;

    const packet: DiscordGatewayPayload = JSON.parse(data);

    // A compressed Reconnect is only handled once it is decompressed, by then its socket may already be closing or replaced. The close handler of
    // that socket then takes care of reconnecting, and a second reconnect here would leave the shard with two connections.
    if (packet.op === GatewayOpcodes.Reconnect && socket && (socket !== this.socket || socket.readyState !== WebSocket.OPEN)) return;

    await this.handleDiscordPacket(packet);
  }

  /**
   * Decompress a zlib/zstd compressed packet
   *
   * @private
   */
  async decompressPacket(data: ArrayBuffer): Promise<string | null> {
    const compressedData = new Uint8Array(data);

    if (this.gatewayConfig.transportCompression) {
      if (!this.inflate) {
        this.logger.fatal('[Shard] Transport compression was enabled but no instance of the decompression was found.');
        return null;
      }

      const writePromise = new Promise<void>((resolve, reject) => {
        this.inflate!.write(compressedData, 'binary', (error) => (error ? reject(error) : resolve()));
      });

      if (this.gatewayConfig.transportCompression === TransportCompression.zlib && !endsWithMarker(compressedData, ZLIB_SYNC_FLUSH)) {
        // The promise is abandoned here, so it has to handle its own errors, otherwise a failed write takes the process down.
        writePromise.catch((error) => this.logger.error('[Shard] There was an error writing to the decompression stream', error));

        return null;
      }

      await writePromise;

      if (!this.inflateBuffer) {
        this.logger.warn('[Shard] The ZLib inflate buffer was cleared at an unexpected moment.');
        return null;
      }

      const decodedData = this.textDecoder.decode(this.inflateBuffer);
      this.inflateBuffer = null;

      return decodedData;
    }

    if (this.gatewayConfig.compress) {
      const decompressed = inflateSync(compressedData);
      const decodedData = this.textDecoder.decode(decompressed);

      return decodedData;
    }

    return null;
  }

  /** Handles a incoming gateway packet. */
  async handleDiscordPacket(packet: DiscordGatewayPayload): Promise<void> {
    // Edge case start: https://github.com/discordeno/discordeno/issues/2311
    this.heart.lastAck = Date.now();
    this.heart.acknowledged = true;
    // Edge case end!

    switch (packet.op) {
      case GatewayOpcodes.Heartbeat: {
        if (!this.isOpen()) return;

        this.heart.lastBeat = Date.now();
        // Discord randomly sends this requiring an immediate heartbeat back.
        // Using a direct socket.send call here because heartbeat requests are reserved by us.
        this.socket?.send(
          JSON.stringify({
            op: GatewayOpcodes.Heartbeat,
            d: this.previousSequenceNumber,
          }),
        );
        this.events.heartbeat?.(this);

        break;
      }
      case GatewayOpcodes.Hello: {
        const interval = (packet.d as DiscordHello).heartbeat_interval;
        this.logger.debug(`[Shard] Shard #${this.id} received Hello`);
        this.startHeartbeating(interval);

        // We need to recalculate the safe requests here, since the heartbeat interval could have changed
        this.bucket.max = this.calculateSafeRequests();
        this.bucket.refillAmount = this.calculateSafeRequests();

        if (this.state !== ShardState.Resuming) {
          // HELLO has been send on a non resume action.
          // This means that the shard starts a new session,
          // therefore the rate limit interval has been reset too.
          this.bucket.used = 0;
          this.bucket.refillBucket();
        }

        this.events.hello?.(this);

        break;
      }
      case GatewayOpcodes.HeartbeatACK: {
        // Manually calculating the round trip time for users who need it.
        if (this.heart.lastBeat) {
          this.heart.rtt = this.heart.lastAck - this.heart.lastBeat;
        }

        this.events.heartbeatAck?.(this);

        break;
      }
      case GatewayOpcodes.Reconnect: {
        this.logger.debug(`[Shard] Received a Reconnect for Shard #${this.id}`);
        this.events.requestedReconnect?.(this);

        await this.resume();

        break;
      }
      case GatewayOpcodes.InvalidSession: {
        const resumable = packet.d as boolean;
        this.logger.debug(`[Shard] Received Invalid Session for Shard #${this.id} with resumable as ${resumable}`);

        this.events.invalidSession?.(this, resumable);

        // We need to wait for a random amount of time between 1 and 5
        // Reference: https://docs.discord.com/developers/events/gateway#resuming
        await delay(Math.floor((Math.random() * 4 + 1) * 1000));

        this.resolves.get('INVALID_SESSION')?.(packet);
        this.resolves.delete('INVALID_SESSION');

        // When resumable is false we need to re-identify
        if (!resumable) {
          await this.identify();

          break;
        }

        // The session is invalid but apparently it is resumable
        await this.resume();

        break;
      }
    }

    switch (packet.t) {
      case 'RESUMED':
        this.state = ShardState.Connected;
        this.events.resumed?.(this);

        this.logger.debug(`[Shard] Shard #${this.id} received RESUMED`);

        // Continue the requests which have been queued since the shard went offline.
        this.offlineSendQueue.forEach((resolve) => resolve());
        // Setting the length to 0 will delete the elements in it
        this.offlineSendQueue.length = 0;

        this.resolves.get('RESUMED')?.(packet);
        this.resolves.delete('RESUMED');
        break;
      case 'READY': {
        const payload = packet.d as DiscordReady;

        // Important for future resumes.
        this.resumeGatewayUrl = payload.resume_gateway_url;
        this.sessionId = payload.session_id;

        this.state = ShardState.Connected;

        this.logger.debug(`[Shard] Shard #${this.id} received READY`);
        this.events.ready?.(this);

        // Continue the requests which have been queued since the shard went offline.
        // Important when this is a re-identify
        this.offlineSendQueue.forEach((resolve) => resolve());
        // Setting the length to 0 will delete the elements in it
        this.offlineSendQueue.length = 0;

        this.resolves.get('READY')?.(packet);
        this.resolves.delete('READY');
        break;
      }
    }

    // Update the sequence number if it is present
    // `s` can be either `null` or a `number`.
    // In order to prevent update misses when `s` is `0` we check against null.
    if (packet.s !== null) {
      this.previousSequenceNumber = packet.s;
    }

    this.events.message?.(this, packet);
  }

  /**
   * Override in order to make the shards presence.
   * async in case devs create the presence based on eg. database values.
   * Passing the shard's id there to make it easier for the dev to use this function.
   */
  async makePresence(): Promise<DiscordUpdatePresence | undefined> {
    return;
  }

  /**
   * This function communicates with the management process, in order to know whether its free to identify.
   * When this function resolves, this means that the shard is allowed to send an identify payload to discord.
   */
  async requestIdentify(): Promise<void> {}

  /** Start sending heartbeat payloads to Discord in the provided interval. */
  startHeartbeating(interval: number): void {
    this.logger.debug(`[Shard] Start heartbeating on Shard #${this.id}`);

    // If old heartbeast exist like after resume, clear the old ones.
    this.stopHeartbeating();

    this.heart.interval = interval;

    // Only set the shard's state to `Unidentified`
    // if heartbeating has not been started due to an identify or resume action.
    if ([ShardState.Disconnected, ShardState.Offline].includes(this.state)) {
      this.logger.debug(`[Shard] Shard is disconnected or offline but the heartbeat was started #${this.id}`);
      this.state = ShardState.Unidentified;
    }

    // The first heartbeat needs to be send with a random delay between `0` and `interval`
    // Using a `setTimeout(_, jitter)` here to accomplish that.
    // `Math.random()` can be `0` so we use `0.5` if this happens
    // Reference: https://docs.discord.com/developers/events/gateway#sending-heartbeats
    const jitter = Math.ceil(this.heart.interval * (Math.random() || 0.5));

    this.heart.timeoutId = setTimeout(() => {
      this.logger.debug(`[Shard] Beginning heartbeating process for Shard #${this.id}`);

      if (!this.isOpen()) return;

      this.logger.debug(`[Shard] Heartbeating on Shard #${this.id}. Previous sequence number: ${this.previousSequenceNumber}`);

      // Using a direct socket.send call here because heartbeat requests are reserved by us.
      this.socket?.send(
        JSON.stringify({
          op: GatewayOpcodes.Heartbeat,
          d: this.previousSequenceNumber,
        }),
      );

      this.heart.lastBeat = Date.now();
      this.heart.acknowledged = false;

      // After the random heartbeat jitter we can start a normal interval.
      this.heart.intervalId = setInterval(async () => {
        if (!this.isOpen()) {
          this.logger.debug(`[Shard] Shard #${this.id} is not open, but attempted heartbeat, ignoring.`);
          return;
        }

        // The Shard did not receive a heartbeat ACK from Discord in time,
        // therefore we have to assume that the connection has failed or got "zombied".
        // The Shard needs to start a re-identify action accordingly.
        // Reference: https://docs.discord.com/developers/events/gateway#heartbeat-interval-example-heartbeat-ack
        if (!this.heart.acknowledged) {
          this.logger.debug(`[Shard] Heartbeat not acknowledged for Shard #${this.id}. Assuming zombied connection.`);
          await this.close(ShardSocketCloseCodes.ZombiedConnection, 'Zombied connection, did not receive an heartbeat ACK in time.');
          return;
        }

        this.logger.debug(`[Shard] Heartbeating on Shard #${this.id}. Previous sequence number: ${this.previousSequenceNumber}`);

        // Using a direct socket.send call here because heartbeat requests are reserved by us.
        this.socket?.send(
          JSON.stringify({
            op: GatewayOpcodes.Heartbeat,
            d: this.previousSequenceNumber,
          }),
        );

        this.heart.lastBeat = Date.now();
        this.heart.acknowledged = false;

        this.events.heartbeat?.(this);
      }, this.heart.interval);
    }, jitter);
  }

  /** Stop the heartbeating process with discord. */
  stopHeartbeating(): void {
    // Clear the regular heartbeat interval.
    clearInterval(this.heart.intervalId);
    // It's possible that the Shard got closed before the first jittered heartbeat.
    // To go safe we should clear the related timeout too.
    clearTimeout(this.heart.timeoutId);
  }
}

/** Check if the buffer ends with the marker */
function endsWithMarker(buffer: Uint8Array, marker: Uint8Array) {
  if (buffer.length < marker.length) return false;

  for (let i = 0; i < marker.length; i++) {
    if (buffer[buffer.length - marker.length + i] !== marker[i]) return false;
  }

  return true;
}

export interface ShardCreateOptions {
  /** The shard id */
  id: number;
  /** The connection details */
  connection: ShardGatewayConfig;
  /** The event handlers for events on the shard. */
  events: ShardEvents;
  /** The logger for the shard */
  logger?: Pick<typeof logger, 'debug' | 'info' | 'warn' | 'error' | 'fatal'>;
  /** The handler to request a space to make an identify request. */
  requestIdentify?: () => Promise<void>;
  /** Function to create the bot status to send on Identify requests */
  makePresence?: () => Promise<DiscordUpdatePresence | undefined>;
}

export default DiscordenoShard;
