// catalogue D06-062, bad form. INTENTIONAL (CWE-613): session cookie without maxAge.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true },
});
