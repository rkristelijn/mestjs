// catalogue D07-069, bad form. INTENTIONAL (CWE-798): literal secretOrKey.
const { Strategy } = require('passport-jwt');

module.exports = new Strategy({ secretOrKey: 'jwt-literal-secret' }, (p, done) => done(null, p));
