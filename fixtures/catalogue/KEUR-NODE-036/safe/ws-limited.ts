// catalogue KEUR-NODE-036, safe form: maxPayload set to what the protocol needs.
import { WebSocketServer } from 'ws';
import type { Server } from 'node:http';

export function attach(server: Server) {
  const wss = new WebSocketServer({
    server,
    path: '/live',
    maxPayload: 64 * 1024,
  });
  wss.on('connection', (ws) => ws.on('message', (m) => ws.send(m)));
  return wss;
}
