// catalogue D08-073, safe form: only the subject id.
import jwt from 'jsonwebtoken';
type User = { id: string; email: string; passwordHash: string };
export const issue = (u: User, key: string) => jwt.sign({ sub: u.id }, key, { algorithm: 'HS256', expiresIn: '15m' });
