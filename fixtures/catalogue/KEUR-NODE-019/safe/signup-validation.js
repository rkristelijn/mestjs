// catalogue KEUR-NODE-019, safe form (near miss): signup form validation of the format, not a login answer.
const USER_RE = /^[a-z0-9_]{3,20}$/;

function validateSignup(userName, password) {
  const errors = {};
  if (!USER_RE.test(userName)) errors.userName = 'Invalid user name';
  if (String(password).length < 12) errors.password = 'Password too short';
  return errors;
}
module.exports = { validateSignup };
