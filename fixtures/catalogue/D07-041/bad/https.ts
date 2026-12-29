// catalogue D07-041, bad form. INTENTIONAL (CWE-327): TLS 1.0 allowed as minimum.
import https from 'node:https';
import fs from 'node:fs';

https.createServer({
  key: fs.readFileSync(process.env.TLS_KEY!),
  cert: fs.readFileSync(process.env.TLS_CERT!),
  minVersion: 'TLSv1',
}, (req, res) => res.end('ok')).listen(8443);
