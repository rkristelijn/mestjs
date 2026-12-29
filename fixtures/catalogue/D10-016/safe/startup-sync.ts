// catalogue D10-016, safe form: sync read once at startup, handler only reads memory.
import fs from 'node:fs';
import express from 'express';

const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));
const app = express();
app.get('/limits', (_req, res) => {
  res.json(config.limits);
});
