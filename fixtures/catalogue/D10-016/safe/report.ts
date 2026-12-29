// catalogue D10-016, safe form: CPU work in a worker thread, aborted when the client disconnects.
import { Worker } from 'node:worker_threads';
import express from 'express';

const app = express();
app.get('/report', (req, res) => {
  const w = new Worker('./report-worker.js');
  req.on('close', () => w.terminate());
  w.on('message', (total) => res.json({ total }));
});
