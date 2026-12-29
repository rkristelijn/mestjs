// catalogue D06-060, bad form. INTENTIONAL (CWE-1275): session cookie without domain.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true },
});
