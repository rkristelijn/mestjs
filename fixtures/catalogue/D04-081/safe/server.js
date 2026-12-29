// catalogue D04-081, safe form: dedicated public folder, auth registered after.
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(require('./auth'));
app.listen(3000);
