// catalogue D02-031, safe form: prototype-less object and Object.hasOwn.
import express from 'express';
const app = express();
const store: Record<string, string> = Object.create(null);
app.get('/has', (req, res) => {
  res.json({ has: Object.hasOwn(store, String(req.query.k)) });
});
