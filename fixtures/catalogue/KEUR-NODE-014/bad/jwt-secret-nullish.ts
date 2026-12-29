// catalogue KEUR-NODE-014, bad form. INTENTIONAL (CWE-1188): JWT secret falls back to '' with ??, so tokens are signed with an empty key. FICTIONAL.
import jwt from 'jsonwebtoken';

const jwtSecret: string = process.env['JWT_SECRET'] ?? '';

export function issue(userId: string): string {
  return jwt.sign({ sub: userId }, jwtSecret, { expiresIn: '15m' });
}
