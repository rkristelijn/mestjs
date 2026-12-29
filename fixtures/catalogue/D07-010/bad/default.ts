// catalogue D07-010, bad form. INTENTIONAL (CWE-916): scrypt with default cost and constant salt.
import { scryptSync } from 'node:crypto';

export const derive = (pw: string) => scryptSync(pw, 'salt', 64);
