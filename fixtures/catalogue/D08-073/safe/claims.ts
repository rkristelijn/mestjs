// catalogue D08-073, safe form: id, role and a verified flag only.
import jwt from 'jsonwebtoken';
type User = { id: string; role: string; emailVerified: boolean };
export const issue = (user: User, key: string) => jwt.sign({ sub: user.id, role: user.role, emailVerified: user.emailVerified }, key, { algorithm: 'HS256', expiresIn: '15m' });
