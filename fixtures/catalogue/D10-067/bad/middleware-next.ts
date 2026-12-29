// catalogue D10-067, bad form. INTENTIONAL (CWE-636): auth middleware calls next() from catch.
import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  try {
    req.user = jwt.verify(req.headers.authorization, process.env.JWT_KEY!);
  } catch (e) {
    next();
  }
  next();
}
