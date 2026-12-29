// KEUR-EXPECT-NOT: KEUR-NODE-015
// catalogue KEUR-NODE-015, safe form (from keur-eval-gaps 8865cfd). hand-written fictional look-alike. Passwords use scrypt with a salt; SHA-512 is only used for a file checksum. FICTIONAL.
import { createHash, randomBytes, scryptSync } from 'crypto';

export function storeUser(user: { name: string; passwordPlain: string }) {
  const salt = randomBytes(16);
  return { name: user.name, salt: salt.toString('hex'), hash: scryptSync(user.passwordPlain, salt, 64).toString('hex') };
}

export function checksum(contents: Buffer): string {
  return createHash('sha512').update(contents).digest('hex');
}
