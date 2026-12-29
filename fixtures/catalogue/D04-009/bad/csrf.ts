// catalogue D04-009, bad form. INTENTIONAL (CWE-352): csurf cookie mode, no session.
import express from 'express';
import csurf from 'csurf';

const app = express();
app.use(csurf({ cookie: true }));
app.post('/settings', (req, res) => res.send('saved'));
