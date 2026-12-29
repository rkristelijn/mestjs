// catalogue KEUR-NODE-015, bad form (from keur-eval-gaps 8865cfd). hand-written fictional case. A password hashed with one round of SHA-512 and no salt (CWE-916). Concept from CodeQL js/insufficient-password-hash. FICTIONAL.
import { createHash } from 'crypto';

export function storeUser(user: { name: string; passwordPlain: string }) {
  return { name: user.name, hash: createHash('sha512').update(user.passwordPlain).digest('hex') };
}
