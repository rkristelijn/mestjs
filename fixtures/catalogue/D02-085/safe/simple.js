// catalogue D02-085, safe form: plain string routes, one parameter per segment.
const express = require('express');
const app = express();
app.get('/files/:name', (req, res) => res.send('ok'));
app.get('/range/:from/:to', (req, res) => res.json(req.params));
