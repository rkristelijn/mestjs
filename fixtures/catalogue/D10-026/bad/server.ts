// catalogue D10-026, bad form. INTENTIONAL (CWE-400): request and header timeouts disabled.
import http from 'node:http';
import { app } from './app';

const server = http.createServer(app);
server.requestTimeout = 0;
server.headersTimeout = 0;
server.keepAliveTimeout = 0;
server.listen(3000);
