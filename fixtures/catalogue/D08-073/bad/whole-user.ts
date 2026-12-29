// catalogue D08-073, bad form. INTENTIONAL (CWE-312): the whole user record is the payload.
import jwt from 'jsonwebtoken';
export const issue = (user: Record<string, unknown>, key: string) => jwt.sign(user, key, { algorithm: 'HS256', expiresIn: '15m' });
