// catalogue D07-018, safe form: pseudoRandomBytes only in a comment.
import { randomBytes } from 'crypto';

// Replaced crypto.pseudoRandomBytes(32) with randomBytes.
export const nonce = () => randomBytes(32);
