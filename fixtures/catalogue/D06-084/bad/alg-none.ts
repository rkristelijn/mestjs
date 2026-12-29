// catalogue D06-084, bad form. INTENTIONAL (CWE-347): none accepted as algorithm.
import jwt from 'jsonwebtoken';
export const check = (t: string) =>
  jwt.verify(t, process.env.JWT_SECRET!, { algorithms: ['HS256', 'none'] });
