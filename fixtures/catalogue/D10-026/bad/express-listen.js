// catalogue D10-026, bad form. INTENTIONAL (CWE-400): idle socket timeout set to never.
const express = require('express');
const app = express();

const server = app.listen(process.env.PORT);
server.setTimeout(0);
server.timeout = 0;
server.headersTimeout = 86400000;
