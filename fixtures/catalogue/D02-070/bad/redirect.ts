// catalogue D02-070, bad form. INTENTIONAL (CWE-601): redirect to X-Forwarded-Host.
import express from 'express';
const app = express();
app.get('/login', (req, res) => {
  res.redirect(`https://${req.get('x-forwarded-host')}/home`);
});
