// catalogue D06-103, safe form: only chosen claims are signed.
import jose from 'jose';
export function issue(user: { id: string; role: string }) {
  return jose.JWT.sign({ sub: user.id, role: user.role }, process.env.JWT_KEY!, { expiresIn: '15m' });
}
