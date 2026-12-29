// catalogue D10-063, safe form: 404 handler and a final four-argument error handler.
import express from 'express';

const app = express();
app.get('/users/:id', async (req, res) => {
  res.json(await db.users.get(req.params.id));
});
app.use((_req, res) => res.status(404).json({ error: 'not found' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'internal error' });
});
