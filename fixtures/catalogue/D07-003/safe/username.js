// catalogue D07-003, safe form: trim and lower-case apply to the username, not the password.
const bcrypt = require('bcrypt');

exports.login = async (body) => {
  const username = body.username.trim().toLowerCase();
  const ok = await bcrypt.compare(body.password, await lookup(username));
  return ok;
};
