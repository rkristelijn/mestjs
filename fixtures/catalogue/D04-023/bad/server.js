// catalogue D04-023, bad form. INTENTIONAL (CWE-352): csrf before methodOverride.
const express = require('express');
const app = express();

app.use(express.csrf());
app.use(express.methodOverride());
app.post('/transfer', (req, res) => res.send('ok'));
