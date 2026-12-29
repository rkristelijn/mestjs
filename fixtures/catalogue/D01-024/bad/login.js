// catalogue D01-024, bad form. INTENTIONAL (CWE-943): body object reaches find.
const User = require('./models/user');

module.exports = async (req, res) => {
  const user = await User.findOne({ username: req.body.username, password: req.body.password });
  if (req.body.id['$ne'] === undefined) return res.json(user);
  res.sendStatus(400);
};
