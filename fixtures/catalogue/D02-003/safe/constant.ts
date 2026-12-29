// catalogue D02-003, safe form: path.join with constants only, name from an index map.
import path from 'path';
import express from 'express';
const app = express();
const files = ['a.pdf', 'b.pdf'];
app.get('/doc/:i', (req, res) => {
  const name = files[Number(req.params.i)];
  if (!name) return res.sendStatus(404);
  res.sendFile(path.join('/srv/docs', name));
});
