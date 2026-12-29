// catalogue D06-068, bad form. INTENTIONAL (CWE-598): session id read from query string.
import express from 'express';
const app = express();
app.get('/me', async (req, res) => {
  const s = await sessions.get(String(req.query.sessionId));
  res.json(s?.user);
});
