// catalogue D02-085, bad form. INTENTIONAL (CWE-1333): nested-quantifier RegExp route.
const express = require('express');
const app = express();
app.get(/^\/files\/([\w-]+\/?)+$/, (req, res) => res.send('ok'));
