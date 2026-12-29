// catalogue D08-084, bad form. INTENTIONAL (CWE-348): trust proxy set to true.
import express from 'express';
const app = express();
app.set('trust proxy', true);
app.get('/ip', (req, res) => res.send(req.ip));
