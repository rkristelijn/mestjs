// catalogue D06-015, safe form: header is not read, express resolves it with trust proxy.
import express from 'express';
const app = express();
app.set('trust proxy', 1);
app.get('/whoami', (req, res) => res.json({ ip: req.ip, forwardedFor: req.ips }));
