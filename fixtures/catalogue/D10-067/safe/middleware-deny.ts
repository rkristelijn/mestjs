// catalogue D10-067, safe form: auth middleware answers 401 and does not call next() on error.
import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  try {
    req.user = jwt.verify(req.headers.authorization, process.env.JWT_KEY!);
  } catch (e) {
    return res.sendStatus(401);
  }
  next();
}
