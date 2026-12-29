// catalogue D02-029, safe form: constant header name, request value only picks a Map entry.
import express from 'express';
const app = express();
const levels = new Map([['a', 'low'], ['b', 'high']]);
app.get('/h', (req, res) => {
  res.setHeader('X-Level', levels.get(String(req.query.name)) ?? 'low');
  res.end();
});
