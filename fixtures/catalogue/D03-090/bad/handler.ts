// catalogue D03-090, bad form. INTENTIONAL (CWE-79): single pass on* attribute and tag removal.
import { Request, Response } from 'express';

export function save(req: Request, res: Response) {
  const bio = req.body.bio.replace(/<script>/gi, '').replace(/ on\w+=/g, '');
  res.json({ bio });
}
