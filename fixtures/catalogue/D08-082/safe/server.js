// catalogue D08-082, safe form: https server with cert and key.
const https = require('https');
const fs = require('fs');
const app = require('./app');
https.createServer({
  cert: fs.readFileSync(process.env.TLS_CERT),
  key: fs.readFileSync(process.env.TLS_KEY),
}, app).listen(443);
