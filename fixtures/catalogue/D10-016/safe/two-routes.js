// catalogue D10-016, safe form: small handlers on one line each; the sync read belongs to a startup helper after them.
const express = require('express');
const fs = require('fs');
const app = express();
app.get('/ping', (req, res) => res.json({ ok: true }));
app.get('/echo', (req, res) => res.json(req.query));
const version = fs.readFileSync('./VERSION', 'utf8');
module.exports = { app, version };
