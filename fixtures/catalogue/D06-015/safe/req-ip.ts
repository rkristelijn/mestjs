// catalogue D06-015, safe form: req.ip with trust proxy as hop count.
import express from 'express';
const app = express();
app.set('trust proxy', 1);
export const adminOnly = (req, res, next) =>
  ['10.0.0.5'].includes(req.ip) ? next() : res.sendStatus(403);
