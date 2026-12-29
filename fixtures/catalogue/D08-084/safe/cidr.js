// catalogue D08-084, safe form: trust proxy limited to a CIDR list.
const express = require('express');
const app = express();
app.set('trust proxy', ['10.0.0.0/8', 'loopback']);
app.get('/ip', (req, res) => res.send(req.ip));
