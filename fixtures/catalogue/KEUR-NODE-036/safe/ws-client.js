// catalogue KEUR-NODE-036, safe form (near miss): a WebSocket client, not a server.
const WebSocket = require('ws');

const socket = new WebSocket('wss://feed.example.test/stream', { maxPayload: 1024 * 1024 });
socket.on('message', (data) => console.log(String(data).length));
module.exports = socket;
