// catalogue D07-041, safe form: TLS 1.3 only, old versions named in a comment.
const tls = require('tls');
const fs = require('fs');

// Do not use TLSv1 or TLSv1.1 here.
tls.createServer({
  key: fs.readFileSync(process.env.TLS_KEY),
  cert: fs.readFileSync(process.env.TLS_CERT),
  minVersion: 'TLSv1.3',
  ciphers: 'TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256',
}).listen(8444);
