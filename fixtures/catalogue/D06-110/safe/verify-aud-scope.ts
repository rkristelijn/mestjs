// catalogue D06-110, safe form: audience verified and scope checked.
import jwt from 'jsonwebtoken';
export function auth(req, res, next) {
  const p = jwt.verify(req.headers.authorization.slice(7), process.env.JWT_SECRET!, { audience: 'api' }) as any;
  if (!String(p.scope).split(' ').includes('orders:read')) return res.sendStatus(403);
  next();
}
