// catalogue D06-087, safe form: signature verified before role check.
import jwt from 'jsonwebtoken';
export function isAdmin(token: string) {
  const p = jwt.verify(token, process.env.JWT_SECRET!) as any;
  return p.role === 'admin';
}
