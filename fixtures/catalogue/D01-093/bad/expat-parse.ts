// catalogue D01-093, bad form. INTENTIONAL (CWE-611): destructured Parser.
import { Parser } from 'node-expat';
import type { Request } from 'express';

export function read(req: Request) {
  const parser = new Parser();
  return parser.parse(String(req.query.xml));
}
