// catalogue D07-041, bad form. INTENTIONAL (CWE-327): legacy protocol method and weak ciphers.
const tls = require('tls');
const fs = require('fs');

tls.createServer({
  key: fs.readFileSync(process.env.TLS_KEY),
  cert: fs.readFileSync(process.env.TLS_CERT),
  secureProtocol: 'TLSv1_method',
  ciphers: 'RC4-SHA:DES-CBC3-SHA',
}).listen(8444);
