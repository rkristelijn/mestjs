// catalogue D06-005, safe form: rate limiter in front of the route.
import express from 'express';
import rateLimit from 'express-rate-limit';
import { execFile } from 'node:child_process';
const app = express();
const limiter = rateLimit({ windowMs: 60_000, max: 10 });
app.get('/report', limiter, (req, res) => {
  execFile('report-tool', [String(req.query.id)], (err, out) => res.send(out));
});
