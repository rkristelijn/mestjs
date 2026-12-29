// catalogue D06-061, safe form: cookie path set.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true, path: '/' },
});
