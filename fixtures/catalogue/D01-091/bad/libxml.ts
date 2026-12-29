// catalogue D01-091, bad form. INTENTIONAL (CWE-611): noent resolves entities.
import { parseXml } from 'libxmljs';
import type { Request, Response } from 'express';

export function importDoc(req: Request, res: Response) {
  const doc = parseXml(req.body.xml, { noent: true, dtdload: true });
  res.json({ root: doc.root()?.name() });
}
