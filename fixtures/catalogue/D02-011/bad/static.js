// catalogue D02-011, bad form. INTENTIONAL (CWE-434): uploads served from a static dir.
const express = require('express');
const app = express();
app.use('/files', express.static('public/uploads'));
app.use(express.static('.'));
