// catalogue D07-025, bad form. INTENTIONAL (CWE-328): MD5 for a security token.
import { createHash } from 'node:crypto';
export const resetToken = (userId: string, secret: string) => createHash('md5').update(userId + secret).digest('hex');
