// catalogue D06-087, safe form: decode only reads the key id header, then the token is verified.
import jwt from 'jsonwebtoken';
export function check(token: string, keys: Record<string, string>) {
  const kid = jwt.decode(token, { complete: true })?.header.kid ?? '';
  return jwt.verify(token, keys[kid], { algorithms: ['RS256'] });
}
