// catalogue D05-008, safe form: redirect manual, only a parsed field is returned.
import express from 'express';
const app = express();
app.get('/proxy', async (req, res) => {
  const r = await fetch('https://example.invalid/data', { redirect: 'manual' });
  const data = (await r.json()) as { name: string };
  res.json({ name: data.name });
});
