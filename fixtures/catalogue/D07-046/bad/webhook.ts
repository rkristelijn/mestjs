// catalogue D07-046, bad form. INTENTIONAL (CWE-208): signature compared with ===.
import { createHmac } from 'node:crypto';
export const verify = (body: string, signature: string, key: string) =>
  createHmac('sha256', key).update(body).digest('hex') === signature;
