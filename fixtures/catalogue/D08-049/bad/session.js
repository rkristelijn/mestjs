// catalogue D08-049, bad form. INTENTIONAL (CWE-1295): default session cookie name.
const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({ secret: process.env.SESSION_SECRET, resave: false }));
