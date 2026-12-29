// catalogue D04-081, bad form. INTENTIONAL (CWE-552): static root is the project.
const express = require('express');
const app = express();

app.use(express.static(__dirname));
app.use(require('./auth'));
app.listen(3000);
