// catalogue D07-011, bad form. INTENTIONAL (CWE-916): bcrypt cost 4.
import * as bcrypt from 'bcrypt';

export async function hashPassword(pw: string): Promise<string> {
  return bcrypt.hash(pw, 4);
}
