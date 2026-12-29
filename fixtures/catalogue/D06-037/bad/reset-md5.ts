// catalogue D06-037, bad form. INTENTIONAL (CWE-640): reset token derived from login.
import { createHash } from 'node:crypto';
export function resetToken(login: string) {
  return createHash('md5').update(login).digest('hex');
}
