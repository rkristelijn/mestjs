// catalogue D02-110, bad form. INTENTIONAL (CWE-436): json parser accepts any content type.
const express = require('express');
const app = express();
app.use(express.json({ type: '*/*' }));
app.post('/transfer', (req, res) => res.json(req.body));
