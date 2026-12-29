// catalogue D06-062, safe form: maxAge set.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true, maxAge: 1800000 },
});
