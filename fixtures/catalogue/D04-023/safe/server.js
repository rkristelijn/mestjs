// catalogue D04-023, safe form: methodOverride runs before csrf.
const express = require('express');
const app = express();

app.use(express.methodOverride());
app.use(express.csrf());
app.post('/transfer', (req, res) => res.send('ok'));
