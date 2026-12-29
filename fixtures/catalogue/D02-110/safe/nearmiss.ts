// catalogue D02-110, safe form: json parser only, strict type; text parser on a separate path.
import express from 'express';
const app = express();
app.use('/pay', express.json({ type: 'application/json' }));
app.use('/notes', express.text());
app.post('/pay', (req, res) => res.sendStatus(204));
