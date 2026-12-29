// catalogue D10-060, safe form: socket and server both have 'error' listeners.
import net from 'node:net';

const server = net.createServer((socket) => {
  socket.on('error', (err) => console.error(err.message));
  socket.pipe(socket);
});
server.on('error', (err) => console.error(err.message));
server.listen(4000);
