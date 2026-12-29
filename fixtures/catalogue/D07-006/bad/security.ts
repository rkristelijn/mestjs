// catalogue D07-006, bad form. INTENTIONAL (CWE-328): MD5 stored as security.hash.
import { createHash } from 'node:crypto';

export function store(user: { password: string }, security: { hash?: string }) {
  security.hash = createHash('md5').update(user.password).digest('hex');
}
