// catalogue D06-094, bad form. INTENTIONAL (CWE-345): verify without issuer or audience.
import jwt from 'jsonwebtoken';
export const check = (t: string) =>
  jwt.verify(t, process.env.JWT_SECRET!, { algorithms: ['HS256'] });
