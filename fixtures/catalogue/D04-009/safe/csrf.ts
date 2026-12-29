// catalogue D04-009, safe form: csurf cookie with secure options, header token.
import express from 'express';
import csurf from 'csurf';

const app = express();
app.use(csurf({ cookie: { httpOnly: true, secure: true, sameSite: 'strict' } }));
app.post('/settings', (req, res) => res.send('saved'));
