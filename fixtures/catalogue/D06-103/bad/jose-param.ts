// catalogue D06-103, bad form. INTENTIONAL (CWE-200): parameter signed whole by jose.
import jose from 'jose';
export function issue(user: object) {
  return jose.JWT.sign(user, process.env.JWT_KEY!, { expiresIn: '15m' });
}
