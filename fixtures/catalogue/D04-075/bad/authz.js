// catalogue D04-075, bad form. INTENTIONAL (CWE-862): next() when no rule matches.
module.exports = function authz(rules) {
  return (req, res, next) => {
    const rule = rules.find((r) => req.path.startsWith(r.prefix));
    if (!rule) return next();
    if (rule.roles.includes(req.user.role)) return next();
    res.status(403).end();
  };
};
