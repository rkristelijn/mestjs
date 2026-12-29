// catalogue D06-066, bad form. INTENTIONAL (CWE-613): token without exp.
import jwt from 'jsonwebtoken';
export const issue = (id: string) =>
  jwt.sign({ sub: id }, process.env.JWT_SECRET!);
