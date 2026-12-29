// catalogue D06-084, safe form: explicit signing algorithms only.
import jwt from 'jsonwebtoken';
export const check = (t: string) =>
  jwt.verify(t, process.env.JWT_SECRET!, { algorithms: ['HS256'] });
