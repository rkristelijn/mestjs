// catalogue D06-110, bad form. INTENTIONAL (CWE-285): API uses sub only, no audience or scope.
import jwt from 'jsonwebtoken';
export function auth(req, res, next) {
  const p = jwt.verify(req.headers.authorization.slice(7), process.env.JWT_SECRET!) as any;
  req.userId = p.sub;
  next();
}
