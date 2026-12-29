// catalogue D01-090, bad form. INTENTIONAL (CWE-502): cookie parsed unsigned.
import type { Request } from 'express';

export function currentUser(req: Request) {
  const session = JSON.parse(req.cookies.session);
  return { id: session.id, admin: session.admin };
}
