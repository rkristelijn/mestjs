// catalogue D06-060, safe form: cookie domain set.
const session = require('express-session');
module.exports = session({
  secret: process.env.SESSION_SECRET,
  cookie: { secure: true, httpOnly: true, domain: 'app.example.invalid' },
});
