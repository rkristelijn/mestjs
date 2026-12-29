// catalogue D07-012, bad form. INTENTIONAL (CWE-916): too few PBKDF2 iterations.
import { pbkdf2Sync, randomBytes } from 'node:crypto';

export const derive = (pw: string) => pbkdf2Sync(pw, randomBytes(16), 10000, 32, 'sha256');
