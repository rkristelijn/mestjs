// catalogue D06-070, safe form: session destroyed server side, cookie cleared.
import express from 'express';
const app = express();
app.post('/logout', (req, res) => {
  req.session.destroy(() => { res.clearCookie('connect.sid'); res.redirect('/'); });
});
