// catalogue D07-018, bad form. INTENTIONAL (CWE-338): pseudoRandomBytes imported by name.
import { pseudoRandomBytes } from 'crypto';

export const nonce = () => pseudoRandomBytes(32);
