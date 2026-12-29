// catalogue D08-026, safe form: async handler forwards errors with next(err).
const express = require('express');
const app = express();
app.get('/x', async (req, res, next) => {
  try { res.json(await load()); } catch (err) { next(err); }
});
app.use((err, req, res, next) => res.status(500).end());
