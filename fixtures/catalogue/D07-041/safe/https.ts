// catalogue D07-041, safe form: TLS 1.2 minimum with strong ciphers.
import https from 'node:https';
import fs from 'node:fs';

https.createServer({
  key: fs.readFileSync(process.env.TLS_KEY!),
  cert: fs.readFileSync(process.env.TLS_CERT!),
  minVersion: 'TLSv1.2',
}, (req, res) => res.end('ok')).listen(8443);
