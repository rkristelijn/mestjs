// catalogue D06-005, bad form. INTENTIONAL (CWE-770): expensive route, no limiter.
import express from 'express';
import { execFile } from 'node:child_process';
const app = express();
app.get('/report', (req, res) => {
  execFile('report-tool', [String(req.query.id)], (err, out) => res.send(out));
});
