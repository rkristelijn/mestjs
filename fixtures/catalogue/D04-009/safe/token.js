// catalogue D04-009, safe form: header token compared with the session token.
module.exports = function csrfCheck(req, res, next) {
  const token = req.get('X-CSRF-Token');
  if (token && token === req.session.csrfToken) return next();
  res.status(403).end();
};
