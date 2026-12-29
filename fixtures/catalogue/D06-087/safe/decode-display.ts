// catalogue D06-087, safe form: decode only to read the expiry for UI display.
import jwt from 'jsonwebtoken';
export function expiresAt(token: string) {
  const p = jwt.decode(token) as { exp?: number } | null;
  return p?.exp ? new Date(p.exp * 1000) : null;
}
