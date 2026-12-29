/*
 * gaps-secure.ts — the CORRECT version of every flaw the gaps cluster and the
 * research cluster plant for the new keur rules (EX-SEC-020, EX-SEC-021,
 * KEUR-NODE-013, KEUR-NODE-014, KEUR-NODE-015). This file is the false-positive
 * guard: none of those rules may fire here. It is NOT wired into the app; it
 * exists so `rule-test-gaps.sh` can prove the rules are precise, not just
 * sensitive.
 *
 * KEUR-EXPECT: (none — this is the clean baseline; any finding of the five
 *   rules above in this file is a false positive to fix in the rule.)
 */
import type { Request, Response } from 'express';
import { randomBytes, scrypt } from 'crypto';
import * as path from 'path';

const FILES_DIR = path.join(process.cwd(), 'public-files');
const settings: Record<string, unknown> = { theme: 'light', role: 'user' };
const ALLOWED_KEYS = ['theme'];

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// reflected XSS: escaped output, or JSON instead of HTML
export function echoSafe(req: Request, res: Response): void {
  res.send(`<h1>Results for ${escapeHtml(String(req.query.q))}</h1>`);
}
export function echoJson(req: Request, res: Response): void {
  res.json({ q: String(req.query.q) });
}

// sendFile: a fixed root, the name reduced to its base name
export function fileSafe(req: Request, res: Response): void {
  const name = path.basename(String(req.query.name));
  res.sendFile(name, { root: FILES_DIR });
}

// property injection: only allow-listed keys are written
export function setSafe(body: { key: string; value: unknown }): void {
  if (ALLOWED_KEYS.includes(body.key)) settings[body.key] = body.value;
}

// secret: fail at start when it is missing, no blank fallback
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.length < 32) {
    throw new Error(`${name} must be set to at least 32 characters`);
  }
  return value;
}
export const COOKIE_SECRET = requireEnv('RESEARCH_COOKIE_SECRET');

// password: salted scrypt, not a single round of SHA-2
export function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return new Promise((resolve, reject) =>
    scrypt(password, salt, 64, (err, key) =>
      err ? reject(err) : resolve(`${salt.toString('hex')}:${key.toString('hex')}`)
    )
  );
}
