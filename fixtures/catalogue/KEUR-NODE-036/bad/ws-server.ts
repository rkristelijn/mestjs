// catalogue KEUR-NODE-036, bad form. INTENTIONAL (CWE-770): no maxPayload, ws accepts 100 MiB messages.
import { WebSocketServer } from 'ws';
import type { Server } from 'node:http';

export function attach(server: Server) {
  const wss = new WebSocketServer({ server, path: '/live' });
  wss.on('connection', (ws) => ws.on('message', (m) => ws.send(m)));
  return wss;
}
