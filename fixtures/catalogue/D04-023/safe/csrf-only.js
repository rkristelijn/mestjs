// catalogue D04-023, safe form: csrf with no method override at all.
const express = require('express');
const csrf = require('csurf');
const app = express();

// methodOverride is intentionally not used here
app.use(csrf({ cookie: false }));
