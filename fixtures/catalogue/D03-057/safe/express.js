// catalogue D03-057, safe form: escapeMarkup left on (true).
const express = require('express');
const app = express();
const engine = require('consolidate');

engine.requires.escapeMarkup = true;
app.engine('html', engine.mustache);
