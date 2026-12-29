// catalogue KEUR-NODE-036, bad form. INTENTIONAL (CWE-770): legacy WebSocket.Server, options over lines.
const WebSocket = require('ws');

const wss = new WebSocket.Server({
  port: 8081,
  perMessageDeflate: true,
  clientTracking: true,
});
wss.on('connection', (socket) => socket.on('message', (data) => socket.send(data)));
module.exports = wss;
