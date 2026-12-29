// catalogue D10-026, safe form: timeouts set; the old zero value is only mentioned.
const express = require('express');
const app = express();

const server = app.listen(process.env.PORT);
// server.requestTimeout = 0 was the unsafe setting we removed
server.requestTimeout = 30000;
server.headersTimeout = 10000;
server.keepAliveTimeout = 5000;
