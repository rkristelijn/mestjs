// catalogue D04-009, bad form. INTENTIONAL (CWE-352): token read only from cookie.
module.exports = function csrfCheck(req, res, next) {
  const token = req.cookies['csrf-token'];
  if (token && token === req.cookies['csrf-token-copy']) return next();
  res.status(403).end();
};
