// catalogue D07-064, bad form. INTENTIONAL (CWE-798): variable assigned a literal.
import jwt from 'jsonwebtoken';

const SECRET = 'my-hs256-secret';
export const sign = (p: object) => jwt.sign(p, SECRET, { expiresIn: '1h' });
