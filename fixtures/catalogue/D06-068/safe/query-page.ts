// catalogue D06-068, safe form: query parameter is a page number, not a session id.
import express from 'express';
const app = express();
app.get('/items', async (req, res) => {
  res.json(await items.page(Number(req.query.page)));
});
