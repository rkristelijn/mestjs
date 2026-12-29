// catalogue D08-003, safe form: passport invalid-password branch is logged.
const LocalStrategy = require('passport-local').Strategy;
const logger = require('./logger');
module.exports = new LocalStrategy(async (name, pass, done) => {
  const user = await find(name);
  if (!user || !(await user.check(pass))) {
    logger.warn({ event: 'login', outcome: 'failure', name });
    return done(null, false);
  }
  return done(null, user);
});
