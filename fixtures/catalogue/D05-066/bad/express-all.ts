// catalogue D05-066, bad form. INTENTIONAL (CWE-749): TRACE answered, any method accepted.
import express from 'express';
const app = express();
app.all('/admin/*', (req, res) => res.send('ok'));
app.trace('/echo', (req, res) => {
  res.status(200).type('message/http').send(`${req.method} ${req.url}`);
});
app.listen(3000);
