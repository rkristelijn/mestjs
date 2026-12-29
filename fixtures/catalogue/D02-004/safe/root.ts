// catalogue D02-004, safe form: root constant, name is a fixed literal.
import express from 'express';
const app = express();
app.get('/f', (req, res) => {
  const dir = String(req.query.dir); // only logged
  console.log(dir);
  res.sendFile('index.html', { root: '/srv/files' });
});
