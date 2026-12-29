// catalogue D08-073, bad form. INTENTIONAL (CWE-312): the hash and personal data are readable by anyone.
import jwt from 'jsonwebtoken';
type User = { id: string; email: string; passwordHash: string };
export const issue = (u: User, key: string) => jwt.sign({ sub: u.id, email: u.email, passwordHash: u.passwordHash }, key, { algorithm: 'HS256', expiresIn: '15m' });
