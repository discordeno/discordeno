import { createDeflate, constants as zlibConstants } from 'node:zlib';
import { type DiscordGatewayPayload, GatewayOpcodes, TransportCompression } from '@discordeno/types';
import { type ServerOptions, type WebSocket, WebSocketServer } from 'ws';

/**
 * This value needs to be AT LEAST `1017`
 *
 * The reason for this is because the calculation in Shard.calculateSafeRequests will return 0 not allowing any sort of message to the websocket server.
 * Discord uses a way higher number for this value, but during this test we lower it since it would be annoying and useless make the test last 40+ seconds to test the heartbeat, but to make this work it needs to be at least 1017 so that calculateSafeRequests return 2 allowing for the shard to send messages.
 */
export const heartbeatInterval = 1017;

export function creatWSServer(options: CreateWsServerOptions) {
  // Port 0 according to the node:http docs is for requesting the OS a random unused port
  const server = new WebSocketServer({ port: 0, verifyClient: options.verifyClient });

  const address = server.address();
  if (typeof address !== 'object' || !address) {
    throw new TypeError('The address of the WebSocketServer should be an non-null object');
  }

  server.on('connection', (socket, request) => {
    const send = createSender(socket, new URL(request.url ?? '/', 'ws://localhost').searchParams.get('compress'));

    send({
      op: GatewayOpcodes.Hello,
      s: null,
      d: {
        heartbeat_interval: heartbeatInterval,
      },
    });

    options.onOpen?.(socket, send);

    socket.on('message', (data) => {
      const msg = JSON.parse(data.toString('utf-8'));
      options.onMessage?.(msg);

      switch (msg.op) {
        case GatewayOpcodes.Heartbeat: {
          send({
            op: GatewayOpcodes.HeartbeatACK,
            s: null,
          });

          break;
        }

        case GatewayOpcodes.Identify: {
          send({
            op: GatewayOpcodes.Dispatch,
            t: 'READY',
            s: 1,
            d: {
              v: 10,
              user: {
                id: '0',
                username: 'test',
                discriminator: '0',
                global_name: 'test',
                avatar: null,
                bot: true,
                verified: true,
                email: null,
                flags: 0,
              },
              shard: [0, 1],
              session_id: '0',
              resume_gateway_url: `ws://localhost:${address.port}`,
              guilds: [],
              application: { id: '0', flags: 0 },
            },
          });

          break;
        }

        case GatewayOpcodes.Resume: {
          send({
            op: GatewayOpcodes.Dispatch,
            t: 'RESUMED',
            s: msg.d.seq + 1,
            d: {},
          });

          break;
        }
      }
    });
  });

  return {
    port: address.port,
    close: () => new Promise<void>((res, rej) => server.close((e) => (e ? rej(e) : res()))),
  };
}

export interface CreateWsServerOptions {
  /** Called for every accepted connection, with the function which sends a payload to it, compressed the way the client asked for. */
  onOpen?: (socket: WebSocket, send: (payload: object) => Promise<void>) => any;
  onMessage?: (message: DiscordGatewayPayload) => any;
  /** Decides whether an upgrade request is accepted, a rejected one fails the opening handshake of the client. */
  verifyClient?: ServerOptions['verifyClient'];
}

/** Create the function which sends a payload to the socket, compressed as one zlib stream when the client asked for `zlib-stream`. */
function createSender(ws: WebSocket, compress: string | null): (payload: object) => Promise<void> {
  if (compress !== TransportCompression.zlib) {
    return async (payload) => ws.send(JSON.stringify(payload));
  }

  const deflate = createDeflate();
  const chunks: Buffer[] = [];

  deflate.on('data', (chunk: Buffer) => chunks.push(chunk));

  // Every payload is flushed with Z_SYNC_FLUSH, so it is sent as one frame ending with the marker the shard waits for. Flushes complete in order.
  return async (payload) => {
    deflate.write(JSON.stringify(payload));

    await new Promise<void>((resolve) => deflate.flush(zlibConstants.Z_SYNC_FLUSH, () => resolve()));

    ws.send(Buffer.concat(chunks.splice(0)));
  };
}
