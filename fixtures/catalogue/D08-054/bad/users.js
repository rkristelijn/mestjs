// catalogue D08-054, bad form. INTENTIONAL (CWE-213): whole entity returned.
const express = require('express');
const app = express();
app.get('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  res.json(user);
});
