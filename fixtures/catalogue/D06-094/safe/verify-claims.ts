// catalogue D06-094, safe form: issuer and audience checked on verify.
import jwt from 'jsonwebtoken';
export const check = (t: string) =>
  jwt.verify(t, process.env.JWT_SECRET!, { algorithms: ['HS256'], issuer: 'https://auth.example.invalid', audience: 'api' });
