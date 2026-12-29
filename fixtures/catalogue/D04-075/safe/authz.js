// catalogue D04-075, safe form: 403 when no rule matches, next() only on allow.
module.exports = function authz(rules) {
  return (req, res, next) => {
    const rule = rules.find((r) => req.path.startsWith(r.prefix));
    if (!rule) return res.status(403).end();
    if (rule.roles.includes(req.user.role)) return next();
    res.status(403).end();
  };
};
