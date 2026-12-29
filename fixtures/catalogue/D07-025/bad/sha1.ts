// catalogue D07-025, bad form. INTENTIONAL (CWE-328): SHA-1 for an API key digest.
import { createHash } from 'node:crypto';
export const keyDigest = (apiKey: string) => createHash('sha1').update(apiKey).digest('hex');
