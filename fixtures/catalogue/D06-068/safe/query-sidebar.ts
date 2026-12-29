// catalogue D06-068, safe form: query parameters that only look like a session id.
import express from 'express';
const app = express();
app.get('/items', async (req, res) => {
  const { sidebar, sortBy } = req.query;
  res.json(await items.list({ sidebar, sortBy, id: req.query.sidx }));
});
