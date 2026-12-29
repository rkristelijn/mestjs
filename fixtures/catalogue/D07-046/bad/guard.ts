// catalogue D07-046, bad form. INTENTIONAL (CWE-208): HMAC guard compares with ===.
import { createHmac } from 'node:crypto';
export const isValid = (rawBody: string, signature: string, key: string) => {
  const actualSig = createHmac('sha256', key).update(rawBody).digest('base64');
  if (signature === actualSig) return true;
  return false;
};
