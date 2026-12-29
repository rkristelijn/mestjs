// catalogue D03-057, bad form. INTENTIONAL (CWE-79): template markup escaping switched off.
const express = require('express');
const app = express();
const engine = require('consolidate');

engine.requires.escapeMarkup = false;
app.engine('html', engine.mustache);
