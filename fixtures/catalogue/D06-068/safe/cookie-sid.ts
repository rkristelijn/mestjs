// catalogue D06-068, safe form: session id only from the cookie.
import express from 'express';
const app = express();
app.get('/me', async (req, res) => {
  const s = await sessions.get(req.cookies['__Host-sid']);
  res.json(s?.user);
});
