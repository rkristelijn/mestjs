// catalogue D04-122, safe form: router-level mount, auth covers every path.
const express = require('express');
const app = express();
const auth = require('./auth');

app.use('/admin', auth);
app.get('/admin/home', (req, res) => res.send('admin'));
