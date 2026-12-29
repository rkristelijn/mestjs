// catalogue D07-025, safe form: random token.
import { randomBytes } from 'node:crypto';
export const resetToken = () => randomBytes(32).toString('hex');
