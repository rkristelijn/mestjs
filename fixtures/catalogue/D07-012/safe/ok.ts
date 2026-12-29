// catalogue D07-012, safe form: 600000 iterations of SHA-256, 16-byte salt.
import { pbkdf2Sync, randomBytes } from 'node:crypto';

export const derive = (pw: string) => pbkdf2Sync(pw, randomBytes(16), 600000, 32, 'sha256');
