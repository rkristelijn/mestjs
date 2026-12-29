// catalogue D08-049, safe form: generic custom cookie name.
const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({ name: 'sid', secret: process.env.SESSION_SECRET, resave: false }));
