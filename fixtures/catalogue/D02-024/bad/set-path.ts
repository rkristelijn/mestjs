// catalogue D02-024, bad form. INTENTIONAL (CWE-1321): set-by-path with request path.
import { set } from 'lodash';
import express from 'express';
const app = express();
app.post('/prefs', express.json(), (req, res) => {
  set(prefs, req.body.path, req.body.value);
  res.sendStatus(204);
});
