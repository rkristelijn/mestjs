// catalogue D08-082, bad form. INTENTIONAL (CWE-319): app listens on plain http.
import express from 'express';
const app = express();
app.get('/', (_req, res) => res.send('ok'));
app.listen(8080);
