// catalogue D07-003, bad form. INTENTIONAL (CWE-257): password altered before hashing.
import * as bcrypt from 'bcrypt';

export async function hash(password: string) {
  const cleaned = password.trim().toLowerCase().slice(0, 16);
  return bcrypt.hash(cleaned, 12);
}
