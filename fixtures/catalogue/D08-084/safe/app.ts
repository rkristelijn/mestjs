// catalogue D08-084, safe form: trust proxy is a single hop count.
import express from 'express';
const app = express();
app.set('trust proxy', 1);
app.get('/ip', (req, res) => res.send(req.ip));
