// catalogue KEUR-NODE-015, bad form. INTENTIONAL (CWE-916): a salt does not make SHA-256 a password hash; it is still fast to brute-force. FICTIONAL.
import { createHash, randomBytes } from 'node:crypto';

export function hashPassword(password: string): { salt: string; hash: string } {
  const salt = randomBytes(16).toString('hex');
  const hash = createHash('sha256').update(salt + password).digest('hex');
  return { salt, hash };
}
