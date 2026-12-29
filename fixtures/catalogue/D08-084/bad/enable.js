// catalogue D08-084, bad form. INTENTIONAL (CWE-348): trust proxy enabled for all hops.
const express = require('express');
const app = express();
app.enable('trust proxy');
app.get('/ip', (req, res) => res.send(req.ip));
