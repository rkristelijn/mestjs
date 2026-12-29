// catalogue D05-062, bad form. INTENTIONAL (CWE-489): demo and test routes shipped.
import express from 'express';
const app = express();
app.use('/test', express.static('test'));
app.get('/sample', (_req, res) => res.send('sample controller'));
app.get('/playground', (_req, res) => res.send('demo'));
app.listen(3000);
