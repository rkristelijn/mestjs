// catalogue D08-086, safe form: per-user response is no-store.
import express from 'express';
const app = express();
app.get('/api/account', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ email: req.user.email, balance: req.user.balance });
});
