// KEUR-EXPECT-NOT: EX-SEC-020
// catalogue EX-SEC-020, safe form (from keur-eval-gaps 8865cfd). hand-written fictional look-alike. The request value is escaped before it is written, or sent as JSON. FICTIONAL.
import type { Request, Response } from 'express';
import escapeHtml from 'escape-html';

export function greet(req: Request, res: Response): void {
  res.write('<p>Welcome back, ' + escapeHtml(String(req.query.displayName)) + '</p>');
  res.end();
}

export function greetJson(req: Request, res: Response): void {
  res.json({ displayName: String(req.query.displayName) });
}
