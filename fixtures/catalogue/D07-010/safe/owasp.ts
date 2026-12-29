// catalogue D07-010, safe form: N = 2^17, r = 8, p = 1, random 16-byte salt.
import { scryptSync, randomBytes } from 'node:crypto';

export const derive = (pw: string) =>
  scryptSync(pw, randomBytes(16), 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
