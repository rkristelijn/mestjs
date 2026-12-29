// catalogue D06-016, safe form: same answer whether or not the email exists.
import express from 'express';
const app = express();
app.post('/register', async (req, res) => {
  if (!(await users.findByEmail(req.body.email))) await users.create(req.body);
  res.status(202).json({ message: 'check your email' });
});
