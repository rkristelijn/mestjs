// catalogue D02-031, bad form. INTENTIONAL (CWE-1321): hasOwnProperty called on object.
import express from 'express';
const app = express();
const store: Record<string, string> = {};
app.get('/has', (req, res) => {
  res.json({ has: store.hasOwnProperty(String(req.query.k)) });
});
