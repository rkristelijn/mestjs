// catalogue D07-011, safe form: cost 12 with a generated salt.
import * as bcrypt from 'bcrypt';

export async function hashPassword(pw: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(pw, salt);
}
