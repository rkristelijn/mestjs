// catalogue D08-054, safe form: only needed fields returned.
const express = require('express');
const app = express();
app.get('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  res.json({ id: user.id, name: user.name });
});
