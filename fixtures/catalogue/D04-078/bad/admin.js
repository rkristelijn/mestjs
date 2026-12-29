// catalogue D04-078, bad form. INTENTIONAL (CWE-285): auth only on GET verb.
const express = require('express');
const app = express();
const auth = require('./auth');

app.get('/admin/*', auth, (req, res) => res.send('admin'));
app.post('/admin/users', (req, res) => res.send('created'));
app.listen(3000);
