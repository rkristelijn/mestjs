// catalogue D06-061, safe form: cookie options passed as a variable that sets domain, path and maxAge.
const session = require('express-session');
const cookie = { secure: true, httpOnly: true, domain: 'app.example.invalid', path: '/', maxAge: 1800000 };
module.exports = session({ secret: process.env.SESSION_SECRET, cookie });
