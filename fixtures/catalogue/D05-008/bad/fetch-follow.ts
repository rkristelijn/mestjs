// catalogue D05-008, bad form. INTENTIONAL (CWE-918): follows redirects, raw body relayed.
import express from 'express';
const app = express();
app.get('/proxy', async (req, res) => {
  const r = await fetch('https://example.invalid/data', { redirect: 'follow' });
  res.send(await r.text());
});
