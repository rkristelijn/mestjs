// catalogue D07-013, bad form. INTENTIONAL (CWE-916): raw binary digest into bcrypt.
import * as bcrypt from 'bcrypt';
import { createHash } from 'node:crypto';

export const hash = (pw: string) =>
  bcrypt.hash(createHash('sha256').update(pw).digest(), 12);
