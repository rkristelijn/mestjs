// catalogue D02-110, bad form. INTENTIONAL (CWE-436): every body parser on one API.
import express from 'express';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());
app.use(express.raw());
app.post('/pay', (req, res) => res.sendStatus(204));
