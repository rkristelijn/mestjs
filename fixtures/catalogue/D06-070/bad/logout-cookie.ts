// catalogue D06-070, bad form. INTENTIONAL (CWE-613): logout only clears the cookie.
import express from 'express';
const app = express();
app.post('/logout', (req, res) => {
  res.clearCookie('connect.sid');
  res.redirect('/');
});
