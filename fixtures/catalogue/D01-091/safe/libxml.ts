// catalogue D01-091, safe form: entities and DTDs stay disabled.
import { parseXml } from 'libxmljs';
import type { Request, Response } from 'express';

export function importDoc(req: Request, res: Response) {
  const doc = parseXml(req.body.xml, { noent: false, dtdload: false, nonet: true });
  res.json({ root: doc.root()?.name() });
}
