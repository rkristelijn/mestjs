// catalogue D02-075, safe form: values forced to string with String() before the filter.
import express from 'express';
const app = express();
app.get('/user', async (req, res) => {
  const user = await User.findOne({ name: String(req.query.name), token: String(req.query.token) });
  res.json(user);
});
