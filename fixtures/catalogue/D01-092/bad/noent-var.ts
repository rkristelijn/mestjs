// catalogue D01-092, bad form. INTENTIONAL (CWE-611): options object variable.
import { parseXml } from 'libxmljs2';
import type { Request, Response } from 'express';

const opts = { noent: true };
export function load(req: Request, res: Response) {
  res.send(parseXml(req.body.xml, opts).toString());
}
