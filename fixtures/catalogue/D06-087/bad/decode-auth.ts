// catalogue D06-087, bad form. INTENTIONAL (CWE-347): decode result used for authorization.
import jwt from 'jsonwebtoken';
export function isAdmin(token: string) {
  const p = jwt.decode(token) as any;
  return p.role === 'admin';
}
