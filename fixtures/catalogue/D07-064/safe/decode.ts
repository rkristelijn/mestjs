// catalogue D07-064, safe form: literal string is not a secret, it is a claim.
import jwt from 'jsonwebtoken';

const issuer = 'https://auth.example.invalid';
export const sign = (p: object) => jwt.sign({ ...p, iss: issuer }, process.env.JWT_SECRET!);
