// catalogue D06-070, safe form: passport logout ends the session before the cookie is cleared.
import express from 'express';
const app = express();
app.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});
