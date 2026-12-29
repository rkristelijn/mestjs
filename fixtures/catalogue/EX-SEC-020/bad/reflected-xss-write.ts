// catalogue EX-SEC-020, bad form (from keur-eval-gaps 8865cfd). hand-written fictional case. Request data concatenated into a text/html body with res.write; concept from the Node.js scanners (njsscan express_xss). FICTIONAL, acme-corp.
import type { Request, Response } from 'express';

export function greet(req: Request, res: Response): void {
  res.write('<p>Welcome back, ' + req.query.displayName + '</p>');
  res.end();
}
