// catalogue D06-061, bad form. INTENTIONAL (CWE-1275): session cookie without path.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true },
});
