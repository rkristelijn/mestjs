// catalogue D02-029, bad form (from keur-eval-gaps 8865cfd). hand-written fictional case. The query string names the property that is written on a shared object (property injection, CWE-915). Concept from semgrep remote-property-injection. FICTIONAL.
import type { Request } from 'express';

const preferences: Record<string, string> = { language: 'en', role: 'viewer' };

export function setPreference(req: Request): void {
  preferences[req.query.name as string] = String(req.query.value);
}
