// catalogue D10-060, bad form. INTENTIONAL (CWE-248): socket has no 'error' listener.
import net from 'node:net';

net.createServer((socket) => {
  socket.write('hello\n');
  socket.pipe(socket);
}).listen(4000);
