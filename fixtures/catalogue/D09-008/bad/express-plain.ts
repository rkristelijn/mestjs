// catalogue D09-008, bad form. INTENTIONAL (CWE-693): no security headers on API.
import express from 'express';

const app = express();

app.get('/api/me', (req, res) => {
  res.json({ user: req.user });
});

app.listen(3000);
