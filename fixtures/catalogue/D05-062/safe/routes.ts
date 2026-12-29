// catalogue D05-062, safe form: test route only registered outside production.
import express from 'express';
const app = express();
if (process.env.NODE_ENV !== 'production') {
  app.get('/test', (_req, res) => res.send('dev only'));
}
app.get('/orders', (_req, res) => res.json([]));
app.listen(3000);
