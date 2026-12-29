// catalogue D05-063, safe form: old router mounted only outside production.
import express from 'express';
const app = express();
if (process.env.NODE_ENV !== 'production') {
  app.use('/v1', legacyRouter);
}
app.use('/v3', currentRouter);
