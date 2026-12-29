// KEUR-EXPECT-NOT: KEUR-NODE-013
// catalogue D02-029, safe form (from keur-eval-gaps 8865cfd). hand-written fictional look-alike. The key is checked against an allow-list on the same line, or stored in a Map. FICTIONAL.
import type { Request } from 'express';

const ALLOWED = ['language', 'theme'];
const preferences: Record<string, string> = { language: 'en', role: 'viewer' };
const history = new Map<string, string>();

export function setPreference(req: Request): void {
  if (ALLOWED.includes(String(req.query.name))) preferences[req.query.name as string] = String(req.query.value);
  history.set(String(req.query.name), String(req.query.value));
}
