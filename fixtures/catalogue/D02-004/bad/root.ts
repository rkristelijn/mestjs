// catalogue D02-004, bad form. INTENTIONAL (CWE-22): root taken from the request.
import express from 'express';
const app = express();
app.get('/f', (req, res) => {
  res.sendFile(String(req.query.name), { root: String(req.query.dir) });
});
