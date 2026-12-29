// catalogue D04-078, safe form: app.all guards all methods under /admin.
const express = require('express');
const app = express();
const auth = require('./auth');

app.all('/admin/*', auth);
app.get('/admin/home', (req, res) => res.send('admin'));
app.post('/admin/users', (req, res) => res.send('created'));
app.listen(3000);
