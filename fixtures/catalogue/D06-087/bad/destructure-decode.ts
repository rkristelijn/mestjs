// catalogue D06-087, bad form. INTENTIONAL (CWE-347): unverified claims decide the user.
import jwt from 'jsonwebtoken';
export function currentUser(token: string) {
  const claims = jwt.decode(token) as { sub: string; role: string };
  return users.get(claims.sub);
}
