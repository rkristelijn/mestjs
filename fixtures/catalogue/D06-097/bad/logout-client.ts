// catalogue D06-097, bad form. INTENTIONAL (CWE-613): logout does not revoke the JWT.
import express from 'express';
const app = express();
app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.sendStatus(204);
});
