// catalogue D06-015, bad form. INTENTIONAL (CWE-348): allowlist from forwarded header.
const allowed = ['10.0.0.5'];
export function adminOnly(req, res, next) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0];
  return allowed.includes(ip) ? next() : res.sendStatus(403);
}
