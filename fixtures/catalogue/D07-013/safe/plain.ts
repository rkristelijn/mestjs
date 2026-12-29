// catalogue D07-013, safe form: no prehash, SHA-256 used only for an unrelated id.
import * as bcrypt from 'bcrypt';
import { createHash } from 'node:crypto';

export const hash = (pw: string) => bcrypt.hash(pw, 12);
export const fingerprint = (s: string) => createHash('sha256').update(s).digest('hex');
