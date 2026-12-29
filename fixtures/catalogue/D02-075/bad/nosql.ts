// catalogue D02-075, bad form. INTENTIONAL (CWE-943): query object passed to DB filter.
import express from 'express';
const app = express();
app.get('/user', async (req, res) => {
  const user = await User.findOne({ name: req.query.name, token: req.query.token });
  res.json(user);
});
