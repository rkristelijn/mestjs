// catalogue D10-026, safe form: finite request, header and idle timeouts.
import http from 'node:http';
import { app } from './app';

const server = http.createServer({ requestTimeout: 30000, headersTimeout: 10000 }, app);
server.keepAliveTimeout = 5000;
server.setTimeout(60000);
server.listen(3000);
