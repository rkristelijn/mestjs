// catalogue D08-009, safe form: opaque id in response, detail only in log.
import express from 'express';
import { randomUUID } from 'crypto';
import logger from './logger';
const app = express();
app.use((err, req, res, next) => {
  const ref = randomUUID();
  logger.error({ ref, err });
  res.status(500).json({ error: 'internal error', ref });
});
