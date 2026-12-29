// catalogue D08-086, bad form. INTENTIONAL (CWE-524): user data cached publicly.
import express from 'express';
const app = express();
app.get('/api/account', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ email: req.user.email, balance: req.user.balance });
});
