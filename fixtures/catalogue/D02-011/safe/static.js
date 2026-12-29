// catalogue D02-011, safe form: uploads outside web root, served by download handler.
const express = require('express');
const app = express();
app.use(express.static('public'));
app.get('/files/:id', (req, res) => res.download(lookup(req.params.id), { root: '/var/data/uploads' }));
