import { randomBytes } from 'node:crypto';
import {
  type BigString,
  type Camelize,
  type DiscordGetGatewayBot,
  type DiscordMemberWithUser,
  type DiscordReady,
  type DiscordRequestChannelInfo,
  type DiscordRequestGuildMembers,
  type DiscordRequestSoundboardSounds,
  type DiscordUpdatePresence,
  type DiscordVoiceStateUpdate,
  GatewayIntents,
  GatewayOpcodes,
  type RequestChannelInfo,
  type RequestGuildMembers,
  type TransportCompression,
} from '@discordeno/types';
import { Collection, jsonSafeReplacer, LeakyBucket, logger } from '@discordeno/utils';
import Shard from './Shard.js';
import { type ShardEvents, ShardSocketCloseCodes, type ShardSocketRequest } from './types.js';

export function createGatewayManager(options: CreateGatewayManagerOptions): GatewayManager {
  const connectionOptions = options.connection ?? {
    url: 'wss://gateway.discord.gg',
    shards: 1,
    sessionStartLimit: {
      maxConcurrency: 1,
      remaining: 1000,
      total: 1000,
      resetAfter: 1000 * 60 * 60 * 24,
    },
  };

  const gateway: GatewayManager = {
    events: options.events ?? {},
    compress: options.compress ?? false,
    transportCompression: options.transportCompression ?? null,
    intents: options.intents ?? 0,
    properties: {
      os: options.properties?.os ?? process.platform,
      browser: options.properties?.browser ?? 'Discordeno',
      device: options.properties?.device ?? 'Discordeno',
    },
    token: options.token,
    url: options.url ?? connectionOptions.url ?? 'wss://gateway.discord.gg',
    version: options.version ?? 10,
    connection: connectionOptions,
    totalShards: options.totalShards ?? connectionOptions.shards ?? 1,
    lastShardId: options.lastShardId ?? (options.totalShards ? options.totalShards - 1 : connectionOptions ? connectionOptions.shards - 1 : 0),
    firstShardId: options.firstShardId ?? 0,
    totalWorkers: options.totalWorkers ?? 4,
    shardsPerWorker: options.shardsPerWorker ?? 25,
    spawnShardDelay: options.spawnShardDelay ?? 5300,
    spreadShardsInRoundRobin: options.spreadShardsInRoundRobin ?? false,
    shards: new Map(),
    buckets: new Map(),
    cache: {
      requestMembers: {
        enabled: options.cache?.requestMembers?.enabled ?? false,
        pending: new Collection(),
      },
    },
    logger: options.logger ?? logger,
    makePresence: options.makePresence ?? (() => Promise.resolve(undefined)),
    resharding: {
      enabled: options.resharding?.enabled ?? true,
      shardsFullPercentage: options.resharding?.shardsFullPercentage ?? 80,
      checkInterval: options.resharding?.checkInterval ?? 28800000, // 8 hours
      shards: new Map(),
      getSessionInfo: options.resharding?.getSessionInfo,
      updateGuildsShardId: options.resharding?.updateGuildsShardId,
      async checkIfReshardingIsNeeded() {
        gateway.logger.debug('[Resharding] Checking if resharding is needed.');

        if (!gateway.resharding.enabled) {
          gateway.logger.debug('[Resharding] Resharding is disabled.');

          return { needed: false };
        }

        if (!gateway.resharding.getSessionInfo) {
          throw new Error("[Resharding] Resharding is enabled but no 'resharding.getSessionInfo()' is not provided.");
        }

        gateway.logger.debug('[Resharding] Resharding is enabled.');

        const sessionInfo = await gateway.resharding.getSessionInfo();

        gateway.logger.debug(`[Resharding] Session info retrieved: ${JSON.stringify(sessionInfo)}`);

        // Don't have enough identify limits to try resharding
        if (sessionInfo.sessionStartLimit.remaining < sessionInfo.shards) {
          gateway.logger.debug('[Resharding] Not enough session start limits left to reshard.');

          return { needed: false, info: sessionInfo };
        }

        gateway.logger.debug('[Resharding] Able to reshard, checking whether necessary now.');

        // 2500 is the max amount of guilds a single shard can handle
        // 1000 is the amount of guilds discord uses to determine how many shards to recommend.
        // This algo helps check if your bot has grown enough to reshard.
        // While this is imprecise as discord changes the recommended number of shard every 1000 guilds it is good enough
        // The alternative is to store the guild count for each shard and require the Guilds intent for `GUILD_CREATE` and `GUILD_DELETE` events
        const percentage = (sessionInfo.shards / ((gateway.totalShards * 2500) / 1000)) * 100;

        // Less than necessary% being used so do nothing
        if (percentage < gateway.resharding.shardsFullPercentage) {
          gateway.logger.debug('[Resharding] Resharding not needed.');

          return { needed: false, info: sessionInfo };
        }

        gateway.logger.info('[Resharding] Resharding is needed.');

        return { needed: true, info: sessionInfo };
      },
      async reshard(info) {
        gateway.logger.info(`[Resharding] Starting the reshard process. Previous total shards: ${gateway.totalShards}`);
        // The information which has just been fetched holds the current session start limit, which the total shards and the buckets are based on.
        gateway.connection.sessionStartLimit = info.sessionStartLimit;
        // Set values on gateway
        gateway.totalShards = info.shards;
        // Handles preparing mid sized bots for LBS
        gateway.totalShards = gateway.calculateTotalShards();
        // Set first shard id if provided in info
        if (typeof info.firstShardId === 'number') gateway.firstShardId = info.firstShardId;
        // Set last shard id if provided in info
        if (typeof info.lastShardId === 'number') gateway.lastShardId = info.lastShardId;
        // If we didn't get any lastShardId, we assume all the shards are to be used
        else gateway.lastShardId = gateway.totalShards - 1;
        gateway.logger.info(`[Resharding] Starting the reshard process. New total shards: ${gateway.totalShards}`);

        // Resetting buckets
        gateway.buckets.clear();
        // Refilling buckets with new values
        gateway.prepareBuckets();

        // Call all the buckets and tell their workers & shards to identify
        const promises = Array.from(gateway.buckets.entries()).map(async ([bucketId, bucket]) => {
          for (const worker of bucket.workers) {
            for (const shardId of worker.queue) {
              await gateway.resharding.tellWorkerToPrepare(worker.id, shardId, bucketId);
            }
          }
        });

        await Promise.all(promises);

        gateway.logger.info(`[Resharding] All shards are now online.`);

        await gateway.resharding.onReshardingSwitch();
      },
      async tellWorkerToPrepare(workerId, shardId, bucketId) {
        gateway.logger.debug(`[Resharding] Telling worker to prepare. Worker: ${workerId} | Shard: ${shardId} | Bucket: ${bucketId}.`);
        const shard = new Shard({
          id: shardId,
          connection: {
            compress: gateway.compress,
            transportCompression: gateway.transportCompression ?? null,
            intents: gateway.intents,
            properties: gateway.properties,
            token: gateway.token,
            totalShards: gateway.totalShards,
            url: gateway.url,
            version: gateway.version,
          },
          events: {
            async message(_shard, payload) {
              // Ignore all events until we swich from the old shards to the new ones.
              if (payload.t === 'READY') {
                await gateway.resharding.updateGuildsShardId?.(
                  (payload.d as DiscordReady).guilds.map((g) => g.id),
                  shardId,
                );
              }
            },
          },
          logger: gateway.logger,
          requestIdentify: async () => await gateway.requestIdentify(shardId),
          makePresence: gateway.makePresence,
        });

        gateway.resharding.shards.set(shardId, shard);

        await shard.identify();

        gateway.logger.debug(`[Resharding] Shard #${shardId} identified.`);
      },
      async onReshardingSwitch() {
        gateway.logger.debug(`[Resharding] Making the switch from the old shards to the new ones.`);

        // Move the events from the old shards to the new ones
        for (const shard of gateway.resharding.shards.values()) {
          shard.events = gateway.events ?? {};
        }

        // Old shards stop processing events
        for (const shard of gateway.shards.values()) {
          const oldHandler = shard.events.message;

          // Change with spread operator to not affect new shards, as changing anything on shard.events will directly change gateway.events, which changes new shards' events
          shard.events = {
            ...shard.events,
            message: async function (_, message) {
              // Member checks need to continue but others can stop
              if (message.t === 'GUILD_MEMBERS_CHUNK') {
                oldHandler?.(shard, message);
              }
            },
          };
        }

        gateway.logger.info(`[Resharding] Shutting down old shards.`);
        await gateway.shutdown(ShardSocketCloseCodes.Resharded, 'Resharded!', false);

        gateway.logger.info(`[Resharding] Completed.`);
        gateway.shards = new Map(gateway.resharding.shards);
        gateway.resharding.shards.clear();
      },
    },

    calculateTotalShards() {
      // Bots under 100k servers do not have access to LBS.
      if (gateway.totalShards < 100) {
        gateway.logger.debug(`[Gateway] Calculating total shards: ${gateway.totalShards}`);
        return gateway.totalShards;
      }

      gateway.logger.debug(`[Gateway] Calculating total shards`, gateway.totalShards, gateway.connection.sessionStartLimit.maxConcurrency);
      // Calculate a multiple of `maxConcurrency` which can be used to connect to the gateway.
      return (
        Math.ceil(
          gateway.totalShards /
            // If `maxConcurrency` is 1, we can safely use 16 to get `totalShards` to be in a multiple of 16 so that we can prepare bots with 100k servers for LBS.
            (gateway.connection.sessionStartLimit.maxConcurrency === 1 ? 16 : gateway.connection.sessionStartLimit.maxConcurrency),
        ) * (gateway.connection.sessionStartLimit.maxConcurrency === 1 ? 16 : gateway.connection.sessionStartLimit.maxConcurrency)
      );
    },
    calculateWorkerId(shardId) {
      const workerId = gateway.spreadShardsInRoundRobin
        ? shardId % gateway.totalWorkers
        : Math.min(Math.floor(shardId / gateway.shardsPerWorker), gateway.totalWorkers - 1);
      gateway.logger.debug(
        `[Gateway] Calculating workerId: Shard: ${shardId} -> Worker: ${workerId} -> Per Worker: ${gateway.shardsPerWorker} -> Total: ${gateway.totalWorkers}`,
      );
      return workerId;
    },
    prepareBuckets() {
      for (let i = 0; i < gateway.connection.sessionStartLimit.maxConcurrency; ++i) {
        gateway.logger.debug(`[Gateway] Preparing buckets for concurrency: ${i}`);
        gateway.buckets.set(i, {
          workers: [],
          leakyBucket: new LeakyBucket({
            max: 1,
            refillAmount: 1,
            refillInterval: gateway.spawnShardDelay,
            logger: this.logger,
          }),
        });
      }

      // Organize all shards into their own buckets
      for (let shardId = gateway.firstShardId; shardId <= gateway.lastShardId; ++shardId) {
        gateway.logger.debug(`[Gateway] Preparing buckets for shard: ${shardId}`);

        if (shardId >= gateway.totalShards) {
          throw new Error(`Shard (id: ${shardId}) is bigger or equal to the used amount of used shards which is ${gateway.totalShards}`);
        }

        const bucketId = shardId % gateway.connection.sessionStartLimit.maxConcurrency;
        const bucket = gateway.buckets.get(bucketId);

        if (!bucket) {
          throw new Error(
            `Shard (id: ${shardId}) got assigned to an illegal bucket id: ${bucketId}, expected a bucket id between 0 and ${
              gateway.connection.sessionStartLimit.maxConcurrency - 1
            }`,
          );
        }

        // Get the worker id for this shard
        const workerId = gateway.calculateWorkerId(shardId);
        const worker = bucket.workers.find((w) => w.id === workerId);

        // If this worker already exists, add the shard to its queue
        if (worker) {
          worker.queue.push(shardId);
        } else {
          bucket.workers.push({ id: workerId, queue: [shardId] });
        }
      }
    },
    async spawnShards() {
      // Prepare the concurrency buckets
      gateway.prepareBuckets();

      const promises = [...gateway.buckets.entries()].map(async ([bucketId, bucket]) => {
        for (const worker of bucket.workers) {
          for (const shardId of worker.queue) {
            await gateway.tellWorkerToIdentify(worker.id, shardId, bucketId);
          }
        }
      });

      // We use Promise.all so we can start all buckets at the same time
      await Promise.all(promises);

      // Check and reshard automatically if auto resharding is enabled.
      if (gateway.resharding.enabled && gateway.resharding.checkInterval !== -1) {
        // It is better to ensure there is always only one
        clearInterval(gateway.resharding.checkIntervalId);

        if (!gateway.resharding.getSessionInfo) {
          gateway.resharding.enabled = false;
          gateway.logger.warn("[Resharding] Resharding is enabled but 'resharding.getSessionInfo()' was not provided. Disabling resharding.");

          return;
        }

        gateway.resharding.checkIntervalId = setInterval(async () => {
          // The timer does not await this callback, so it has to handle its own errors, otherwise a single failed check terminates the process.
          try {
            const reshardingInfo = await gateway.resharding.checkIfReshardingIsNeeded();

            if (reshardingInfo.needed && reshardingInfo.info) await gateway.resharding.reshard(reshardingInfo.info);
          } catch (error) {
            gateway.logger.error('[Resharding] The resharding check failed, it will be retried at the next interval.', error);
          }
        }, gateway.resharding.checkInterval);
      }
    },
    async shutdown(code, reason, clearReshardingInterval = true) {
      if (clearReshardingInterval) clearInterval(gateway.resharding.checkIntervalId);

      await Promise.all(Array.from(gateway.shards.values()).map((shard) => shard.close(code, reason)));
    },
    async sendPayload(shardId, payload) {
      const shard = gateway.shards.get(shardId);

      if (!shard) {
        throw new Error(`Shard (id: ${shardId} not found`);
      }

      await shard.send(payload);
    },
    async tellWorkerToIdentify(workerId, shardId, bucketId) {
      gateway.logger.debug(`[Gateway] Tell worker #${workerId} to identify shard #${shardId} from bucket ${bucketId}`);
      await gateway.identify(shardId);
    },
    async identify(shardId: number) {
      let shard = this.shards.get(shardId);
      gateway.logger.debug(`[Gateway] Identifying ${shard ? 'existing' : 'new'} shard (${shardId})`);

      if (!shard) {
        shard = new Shard({
          id: shardId,
          connection: {
            compress: this.compress,
            transportCompression: gateway.transportCompression,
            intents: this.intents,
            properties: this.properties,
            token: this.token,
            totalShards: this.totalShards,
            url: this.url,
            version: this.version,
          },
          events: gateway.events ?? {},
          logger: this.logger,
          requestIdentify: async () => await gateway.requestIdentify(shardId),
          makePresence: gateway.makePresence,
        });

        this.shards.set(shardId, shard);
      }

      await shard.identify();
    },

    async requestIdentify(shardId) {
      gateway.logger.debug(`[Gateway] Shard #${shardId} requested an identify.`);

      const bucket = gateway.buckets.get(shardId % gateway.connection.sessionStartLimit.maxConcurrency);

      if (!bucket) {
        throw new Error("Can't request identify for a shard that is not assigned to any bucket.");
      }

      await bucket.leakyBucket.acquire();

      gateway.logger.debug(`[Gateway] Approved identify request for Shard #${shardId}.`);
    },

    async kill(shardId: number) {
      const shard = this.shards.get(shardId);
      if (!shard) {
        gateway.logger.debug(`[Gateway] Shard #${shardId} was requested to be killed, but the shard could not be found.`);
        return;
      }

      gateway.logger.debug(`[Gateway] Killing Shard #${shardId}`);
      this.shards.delete(shardId);
      await shard.shutdown();
    },

    // Helpers methods below this

    calculateShardId(guildId, totalShards) {
      // If none is provided, use the total shards number from gateway object.
      if (!totalShards) totalShards = gateway.totalShards;
      // If it is only 1 shard, it will always be shard id 0
      if (totalShards === 1) {
        gateway.logger.debug(`[Gateway] calculateShardId (1 shard)`);
        return 0;
      }

      gateway.logger.debug(`[Gateway] calculateShardId (guildId: ${guildId}, totalShards: ${totalShards})`);
      return Number((BigInt(guildId) >> 22n) % BigInt(totalShards));
    },

    async joinVoiceChannel(guildId, channelId, options) {
      const shardId = gateway.calculateShardId(guildId);

      gateway.logger.debug(`[Gateway] joinVoiceChannel guildId: ${guildId} channelId: ${channelId}`);

      await gateway.sendPayload(shardId, {
        op: GatewayOpcodes.VoiceStateUpdate,
        d: {
          guild_id: guildId.toString(),
          channel_id: channelId.toString(),
          self_mute: options?.selfMute ?? false,
          self_deaf: options?.selfDeaf ?? true,
        } satisfies DiscordVoiceStateUpdate,
      });
    },

    async editBotStatus(data) {
      gateway.logger.debug(`[Gateway] editBotStatus data: ${JSON.stringify(data, jsonSafeReplacer)}`);

      await Promise.all([...gateway.shards.values()].map((shard) => gateway.editShardStatus(shard.id, data)));
    },

    async editShardStatus(shardId, data) {
      gateway.logger.debug(`[Gateway] editShardStatus shardId: ${shardId} -> data: ${JSON.stringify(data)}`);

      await gateway.sendPayload(shardId, {
        op: GatewayOpcodes.PresenceUpdate,
        d: {
          since: data.since,
          afk: data.afk,
          activities: data.activities,
          status: data.status,
        } satisfies DiscordUpdatePresence,
      });
    },

    async requestMembers(guildId, options) {
      const shardId = gateway.calculateShardId(guildId);

      // The limit and nonce set below must not end up in the object of the caller, which may be used for further requests.
      options &&= { ...options };

      if (options?.userIds?.length) {
        gateway.logger.debug(`[Gateway] requestMembers guildId: ${guildId} -> setting user limit based on userIds length: ${options.userIds.length}`);

        options.limit = options.userIds.length;
      }

      // Without user ids, an empty query is sent, which asks for the entire member list whatever the limit is.
      const query = options?.query ?? (options?.userIds?.length ? undefined : '');

      // Discord requires the GUILD_MEMBERS intent to request the entire member list.
      if (!options?.userIds?.length && query === '' && (gateway.intents & GatewayIntents.GuildMembers) === 0)
        throw new Error('Cannot fetch the entire member list without the GUILD_MEMBERS intent');

      gateway.logger.debug(`[Gateway] requestMembers guildId: ${guildId} -> data: ${JSON.stringify(options, jsonSafeReplacer)}`);

      if (!options?.nonce) {
        let nonce = '';

        while (!nonce || gateway.cache.requestMembers.pending.has(nonce)) {
          nonce = randomBytes(16).toString('hex');
        }

        options ??= { limit: 0 };
        options.nonce = nonce;
      }

      // Overwriting the entry of an already pending request would leave its caller waiting forever.
      if (gateway.cache.requestMembers.enabled && options?.nonce && gateway.cache.requestMembers.pending.has(options.nonce)) {
        throw new Error(`A member request with the nonce '${options.nonce}' is already pending.`);
      }

      const members = !gateway.cache.requestMembers.enabled
        ? []
        : new Promise<Camelize<DiscordMemberWithUser[]>>((resolve, reject) => {
            // Should never happen.
            if (!gateway.cache.requestMembers.enabled || !options?.nonce) {
              reject(new Error("Can't request the members without the nonce or with the feature disabled."));
              return;
            }

            gateway.cache.requestMembers.pending.set(options.nonce, {
              nonce: options.nonce,
              resolve,
              members: [],
            });
          });

      try {
        await gateway.sendPayload(shardId, {
          op: GatewayOpcodes.RequestGuildMembers,
          d: {
            guild_id: guildId.toString(),
            query,
            limit: options?.limit ?? 0,
            presences: options?.presences ?? false,
            user_ids: options?.userIds?.map((id) => id.toString()),
            nonce: options?.nonce,
          } satisfies DiscordRequestGuildMembers,
        });
      } catch (error) {
        // The members will never arrive, so the request may not be kept around.
        if (options?.nonce) gateway.cache.requestMembers.pending.delete(options.nonce);

        throw error;
      }

      return await members;
    },

    async requestChannelInfo(guildId, options) {
      const shardId = gateway.calculateShardId(guildId);

      gateway.logger.debug(`[Gateway] requestChannelInfo guildId: ${guildId}`);

      await gateway.sendPayload(shardId, {
        op: GatewayOpcodes.RequestChannelInfo,
        d: {
          guild_id: guildId.toString(),
          fields: options.fields,
        } satisfies DiscordRequestChannelInfo,
      });
    },

    async leaveVoiceChannel(guildId) {
      const shardId = gateway.calculateShardId(guildId);

      gateway.logger.debug(`[Gateway] leaveVoiceChannel guildId: ${guildId} Shard ${shardId}`);

      await gateway.sendPayload(shardId, {
        op: GatewayOpcodes.VoiceStateUpdate,
        d: {
          guild_id: guildId.toString(),
          channel_id: null,
          self_mute: false,
          self_deaf: false,
        } satisfies DiscordVoiceStateUpdate,
      });
    },

    async requestSoundboardSounds(guildIds) {
      /**
       * Discord will send the events for the guilds that are "under the shard" that sends the opcode.
       * For this reason we need to group the ids with the shard the calculateShardId method gives
       */

      const map = new Map<number, string[]>();

      for (const guildId of guildIds) {
        const shardId = gateway.calculateShardId(guildId);

        const ids = map.get(shardId) ?? [];
        map.set(shardId, ids);

        ids.push(guildId.toString());
      }

      await Promise.all(
        [...map.entries()].map(([shardId, ids]) =>
          gateway.sendPayload(shardId, {
            op: GatewayOpcodes.RequestSoundboardSounds,
            d: {
              guild_ids: ids,
            } satisfies DiscordRequestSoundboardSounds,
          }),
        ),
      );
    },
  };

  return gateway;
}

export interface CreateGatewayManagerOptions {
  /**
   * Id of the first Shard which should get controlled by this manager.
   *
   * @default 0
   */
  firstShardId?: number;
  /**
   * Id of the last Shard which should get controlled by this manager.
   *
   * @default totalShards - 1
   */
  lastShardId?: number;
  /**
   * Delay in milliseconds to wait before spawning next shard. OPTIMAL IS ABOVE 5100. YOU DON'T WANT TO HIT THE RATE LIMIT!!!
   *
   * @default 5300
   */
  spawnShardDelay?: number;
  /**
   * Total amount of shards your bot uses. Useful for zero-downtime updates or resharding.
   *
   * @default 1
   */
  totalShards?: number;
  /**
   * The amount of shards to load per worker.
   *
   * @default 25
   */
  shardsPerWorker?: number;
  /**
   * The total amount of workers to use for your bot.
   *
   * @default 4
   */
  totalWorkers?: number;
  /**
   * Whether to spread shards across workers in a round-robin manner.
   *
   * @remarks
   * By default, shards are assigned to workers in contiguous blocks based on shardsPerWorker. If any shard is left over, it will be assigned to the last worker.
   * This means that if you have 3 workers and 40 shards while shardsPerWorker is 10, the first worker will get shards 0-9, the second worker will get shards 10-19, and so on, the last worker will get shards 20-39.
   *
   * If this option is set to true, the shards will be assigned in a round-robin manner to spread more evenly across workers.
   * For example, with 3 workers and 40 shards, the first shard will go to worker 0, the second shard to worker 1, the third shard to worker 2, the fourth shard to worker 0, and so on.
   *
   * @default false
   */
  spreadShardsInRoundRobin?: boolean;
  /** Important data which is used by the manager to connect shards to the gateway. */
  connection?: Camelize<DiscordGetGatewayBot>;
  /** Whether incoming payloads are compressed using zlib.
   *
   * @default false
   */
  compress?: boolean;
  /** What transport compression should be used */
  transportCompression?: TransportCompression | null;
  /** The calculated intent value of the events which the shard should receive.
   *
   * @default 0
   */
  intents?: number;
  /** Identify properties to use */
  properties?: {
    /** Operating system the shard runs on.
     *
     * @default "darwin" | "linux" | "windows"
     */
    os: string;
    /** The "browser" where this shard is running on.
     *
     * @default "Discordeno"
     */
    browser: string;
    /** The device on which the shard is running.
     *
     * @default "Discordeno"
     */
    device: string;
  };
  /** Bot token which is used to connect to Discord */
  token: string;
  /** The URL of the gateway which should be connected to.
   *
   * @default "wss://gateway.discord.gg"
   */
  url?: string;
  /** The gateway version which should be used.
   *
   * @default 10
   */
  version?: number;
  /** The events handlers */
  events?: ShardEvents;
  /** This managers cache related settings. */
  cache?: {
    requestMembers?: {
      /**
       * Whether or not request member requests should be cached.
       *
       * @default false
       */
      enabled?: boolean;
    };
  };
  /**
   * The logger that the gateway manager will use.
   *
   * @remarks
   * The default is the logger exported by `@discordeno/utils`.
   *
   * @default logger
   */
  logger?: Pick<typeof logger, 'debug' | 'info' | 'warn' | 'error' | 'fatal'>;
  /**
   * Make the presence for when the bot connects to the gateway
   *
   * @remarks
   * This function will be called each time a Shard is going to identify.
   */
  makePresence?: () => Promise<DiscordUpdatePresence | undefined>;
  /** Options related to resharding. */
  resharding?: {
    /**
     * Whether or not automated resharding should be enabled.
     *
     * @default true
     */
    enabled: boolean;
    /**
     * The % of how full a shard is when resharding should be triggered.
     *
     * @remarks
     * We use discord recommended shard value to get an **approximation** of the shard full percentage to compare with this value so the bot may not reshard at the exact percentage provided but may reshard when it is a bit higher than the provided percentage.
     * For accurate calculation, you may override the `checkIfReshardingIsNeeded` function.
     *
     * @default 80
     */
    shardsFullPercentage: number;
    /**
     * The interval in milliseconds, of how often to check whether resharding is needed and reshard automatically. Set to -1 to disable auto resharding.
     *
     * @default 28800000 (8 hours)
     */
    checkInterval: number;
    /** Handler to get shard count and other session info. */
    getSessionInfo?: () => Promise<Camelize<DiscordGetGatewayBot>>;
    /** Handler to edit the shard id on any cached guilds. */
    updateGuildsShardId?: (guildIds: string[], shardId: number) => Promise<void>;
  };
}

export interface GatewayManager extends Required<CreateGatewayManagerOptions> {
  /** The max concurrency buckets. Those will be created when the `spawnShards` (which calls `prepareBuckets` under the hood) function gets called. */
  buckets: Map<
    number,
    {
      workers: Array<{ id: number; queue: number[] }>;
      /** The bucket to queue the identifies. */
      leakyBucket: LeakyBucket;
    }
  >;
  /** The shards that are created. */
  shards: Map<number, Shard>;
  /** The logger for the gateway manager. */
  logger: Pick<typeof logger, 'debug' | 'info' | 'warn' | 'error' | 'fatal'>;
  /** Everything related to resharding. */
  resharding: CreateGatewayManagerOptions['resharding'] & {
    /** The interval id of the check interval. This is used to clear the interval when the manager is shutdown. */
    checkIntervalId?: NodeJS.Timeout | undefined;
    /** Holds the shards that resharding has created. Once resharding is done, this replaces the gateway.shards */
    shards: Map<number, Shard>;
    /** Handler to check if resharding is necessary. */
    checkIfReshardingIsNeeded: () => Promise<{ needed: boolean; info?: Camelize<DiscordGetGatewayBot> }>;
    /**
     * Handler to begin resharding.
     *
     * @remarks
     * This function will resolve once the resharding is done.
     * So when all the calls to `tellWorkerToPrepare` and `onReshardingSwitch` are done.
     */
    reshard: (info: Camelize<DiscordGetGatewayBot> & { firstShardId?: number; lastShardId?: number }) => Promise<void>;
    /**
     * Handler to communicate to a worker that it needs to spawn a new shard and identify it for the resharding.
     *
     * @remarks
     * This handler works in the same way as the {@link tellWorkerToIdentify} handler.
     * So you should wait for the worker to have identified the shard before resolving the promise.
     */
    tellWorkerToPrepare: (workerId: number, shardId: number, bucketId: number) => Promise<void>;
    /**
     * Handle called when all the workers have finished preparing for the resharding.
     *
     * This should make the new resharded shards become the active ones and shutdown the old ones
     */
    onReshardingSwitch: () => Promise<void>;
  };
  /** Determine max number of shards to use based upon the max concurrency. */
  calculateTotalShards: () => number;
  /** Determine the id of the worker which is handling a shard. */
  calculateWorkerId: (shardId: number) => number;
  /** Prepares all the buckets that are available for identifying the shards. */
  prepareBuckets: () => void;
  /** Start identifying all the shards. */
  spawnShards: () => Promise<void>;
  /** Shutdown all shards. */
  shutdown: (code: number, reason: string, clearReshardingInterval?: boolean) => Promise<void>;
  sendPayload: (shardId: number, payload: ShardSocketRequest) => Promise<void>;
  /**
   * Allows users to hook in and change to communicate to different workers across different servers or anything they like.
   * For example using redis pubsub to talk to other servers.
   *
   * @remarks
   * This should wait for the worker to have identified the shard before resolving the returned promise.
   */
  tellWorkerToIdentify: (workerId: number, shardId: number, bucketId: number) => Promise<void>;
  /** Tell the manager to identify a Shard. If this Shard is not already managed this will also add the Shard to the manager. */
  identify: (shardId: number) => Promise<void>;
  /** Kill a shard. Close a shards connection to Discord's gateway (if any) and remove it from the manager. */
  kill: (shardId: number) => Promise<void>;
  /** This function makes sure that the bucket is allowed to make the next identify request. */
  requestIdentify: (shardId: number) => Promise<void>;
  /** Calculates the number of shards based on the guild id and total shards. */
  calculateShardId: (guildId: BigString, totalShards?: number) => number;
  /**
   * Connects the bot user to a voice or stage channel.
   *
   * This function sends the _Update Voice State_ gateway command over the gateway behind the scenes.
   *
   * @param guildId - The ID of the guild the voice channel to join is in.
   * @param channelId - The ID of the channel you want to join.
   * @param options - The parameters for joining the voice channel.
   *
   * @remarks
   * Requires the `CONNECT` permission.
   *
   * Fires a _Voice State Update_ gateway event.
   *
   * @see {@link https://docs.discord.com/developers/events/gateway-events#update-voice-state}
   */
  joinVoiceChannel: (
    guildId: BigString,
    channelId: BigString,
    options?: Camelize<Omit<DiscordVoiceStateUpdate, 'guild_id' | 'channel_id'>>,
  ) => Promise<void>;
  /**
   * Edits the bot status in all shards that this gateway manages.
   *
   * @param data - The status data to set the bots status to.
   * @returns nothing
   */
  editBotStatus: (data: DiscordUpdatePresence) => Promise<void>;
  /**
   * Edits the bot's status on one shard.
   *
   * @param shardId - The shard id to edit the status for.
   * @param data - The status data to set the bots status to.
   * @returns nothing
   */
  editShardStatus: (shardId: number, data: DiscordUpdatePresence) => Promise<void>;
  /**
   * Fetches the list of members for a guild over the gateway. If `gateway.cache.requestMembers.enabled` is not set, this function will return an empty array and you'll have to handle the `GUILD_MEMBERS_CHUNK` events yourself.
   *
   * @param guildId - The ID of the guild to get the list of members for.
   * @param options - The parameters for the fetching of the members.
   *
   * @remarks
   * If requesting the entire member list:
   * - Requires the `GUILD_MEMBERS` intent.
   *
   * If requesting presences ({@link RequestGuildMembers.presences | presences} set to `true`):
   * - Requires the `GUILD_PRESENCES` intent.
   *
   * If requesting a prefix ({@link RequestGuildMembers.query | query} non-`undefined`):
   * - Returns a maximum of 100 members.
   *
   * If requesting a users by ID ({@link RequestGuildMembers.userIds | userIds} non-`undefined`):
   * - Returns a maximum of 100 members.
   *
   * Fires a _Guild Members Chunk_ gateway event for every 1000 members fetched.
   *
   * @see {@link https://docs.discord.com/developers/events/gateway-events#request-guild-members}
   */
  requestMembers: (guildId: BigString, options?: Omit<RequestGuildMembers, 'guildId'>) => Promise<Camelize<DiscordMemberWithUser[]>>;
  /**
   * Requests ephemeral channel data for channels in a guild
   *
   * @param guildId - The ID of the guild to get the ephemeral channel data for.
   * @param options - The parameters for the fetching of the ephemeral channel data.
   * @returns - This method returns nothing. The server will send a CHANNEL_INFO event
   *
   * @see {@link https://docs.discord.com/developers/events/gateway-events#request-channel-info}
   */
  requestChannelInfo: (guildId: BigString, options: Omit<RequestChannelInfo, 'guildId'>) => Promise<void>;
  /**
   * Leaves the voice channel the bot user is currently in.
   *
   * This function sends the _Update Voice State_ gateway command over the gateway behind the scenes.
   *
   * @param guildId - The ID of the guild the voice channel to leave is in.
   *
   * @remarks
   * Fires a _Voice State Update_ gateway event.
   *
   * @see {@link https://docs.discord.com/developers/events/gateway-events#update-voice-state}
   */
  leaveVoiceChannel: (guildId: BigString) => Promise<void>;
  /**
   * Used to request soundboard sounds for a list of guilds.
   *
   * This function sends multiple (see remarks) _Request Soundboard Sounds_ gateway command over the gateway behind the scenes.
   *
   * @param guildIds - The guilds to get the sounds from
   *
   * @remarks
   * Fires a _Soundboard Sounds_ gateway event.
   *
   * ⚠️ Discord will send the _Soundboard Sounds_ for each of the guild ids
   * however you may not receive the same number of events as the ids passed to _Request Soundboard Sounds_ for one of the following reasons:
   * - The bot is not in the server provided
   * - The shard the message has been sent from does not receive events for the specified guild
   *
   * To avoid this Discordeno will automatically try to group the ids based on what shard they will need to be sent, but this involves sending multiple messages in multiple shards.
   *
   * @see {@link https://docs.discord.com/developers/events/gateway-events#request-soundboard-sounds}
   */
  requestSoundboardSounds: (guildIds: BigString[]) => Promise<void>;
  /** This managers cache related settings. */
  cache: {
    requestMembers: {
      /**
       * Whether or not request member requests should be cached.
       *
       * @default false
       */
      enabled: boolean;
      /** The pending requests. */
      pending: Collection<string, RequestMemberRequest>;
    };
  };
}

export interface RequestMemberRequest {
  /** The unique nonce for this request. */
  nonce: string;
  /** The resolver handler to run when all members arrive. */
  resolve: (value: Camelize<DiscordMemberWithUser[]> | PromiseLike<Camelize<DiscordMemberWithUser[]>>) => void;
  /** The members that have already arrived for this request. */
  members: DiscordMemberWithUser[];
}
