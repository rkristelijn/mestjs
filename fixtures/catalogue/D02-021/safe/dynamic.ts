// catalogue D02-021, safe form: plugin chosen from a fixed list of modules.
import express from 'express';
import * as alpha from './plugins/alpha';
import * as beta from './plugins/beta';
const app = express();
const plugins: Record<string, { info(): unknown }> = { alpha, beta };
app.get('/plugin', (req, res) => {
  const mod = plugins[String(req.query.x)];
  mod ? res.json(mod.info()) : res.sendStatus(404);
});
