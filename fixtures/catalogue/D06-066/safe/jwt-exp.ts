// catalogue D06-066, safe form: short expiry set at signing.
import jwt from 'jsonwebtoken';
export const issue = (id: string) =>
  jwt.sign({ sub: id }, process.env.JWT_SECRET!, { expiresIn: '15m' });
