// catalogue D07-004, bad form. INTENTIONAL (CWE-258): unvalidated input into bcrypt.
import * as bcrypt from 'bcrypt';

export async function register(body: { password: string }) {
  return bcrypt.hash(body.password, 12);
}
