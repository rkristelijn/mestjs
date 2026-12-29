// catalogue D01-024, safe form: fixed fields cast with String().
const User = require('./models/user');

module.exports = async (req, res) => {
  const username = String(req.body.username);
  const user = await User.findOne({ username, password: String(req.body.password) });
  res.json(user);
};
