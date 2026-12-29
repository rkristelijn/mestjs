// catalogue D07-004, safe form: HMAC prehash with pepper, explicit handling of long input.
import * as bcrypt from 'bcrypt';
import { createHmac } from 'node:crypto';

export async function register(body: { password: string }) {
  const pre = createHmac('sha256', process.env.PEPPER!).update(body.password).digest('base64');
  return bcrypt.hash(pre, 12);
}
