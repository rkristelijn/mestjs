// catalogue D02-003, bad form. INTENTIONAL (CWE-22): replace blacklist of ../ only.
import path from 'path';
import express from 'express';
const app = express();
app.get('/doc/:name', (req, res) => {
  const clean = req.params.name.replace('../', '');
  res.sendFile(path.resolve('/srv/docs', clean));
});
