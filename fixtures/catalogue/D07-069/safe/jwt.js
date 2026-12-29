// catalogue D07-069, safe form: secretOrKey from environment.
const { Strategy } = require('passport-jwt');

module.exports = new Strategy({ secretOrKey: process.env.JWT_SECRET }, (p, done) => done(null, p));
