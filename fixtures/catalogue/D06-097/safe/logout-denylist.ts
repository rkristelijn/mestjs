// catalogue D06-097, safe form: jti denylist on logout.
import express from 'express';
const app = express();
app.post('/logout', async (req, res) => {
  await redis.set(`deny:${req.auth.jti}`, '1', 'EX', 900);
  res.clearCookie('token');
  res.sendStatus(204);
});
