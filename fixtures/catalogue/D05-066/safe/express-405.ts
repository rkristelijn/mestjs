// catalogue D05-066, safe form: explicit methods, others rejected with 405.
import express from 'express';
const app = express();
app.get('/admin/users', (req, res) => res.send('ok'));
app.all('/admin/users', (_req, res) => {
  res.set('Allow', 'GET').status(405).end();
});
app.listen(3000);
