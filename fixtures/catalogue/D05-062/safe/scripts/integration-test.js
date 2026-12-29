// catalogue D05-062, safe near miss: a local integration test script under scripts/ (not shipped code).
const express = require('express');
const app = express();
app.get('/test', (req, res) => res.json({ status: 'ok' }));
