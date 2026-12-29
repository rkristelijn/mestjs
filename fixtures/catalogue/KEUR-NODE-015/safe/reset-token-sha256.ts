// catalogue KEUR-NODE-015, safe form (near-miss): SHA-256 over a random reset token is fine, the input has full entropy. FICTIONAL.
import { createHash, randomBytes } from 'node:crypto';

export function newResetToken(): { token: string; stored: string } {
  const token = randomBytes(32).toString('base64url');
  const stored = createHash('sha256').update(token).digest('hex');
  return { token, stored };
}
