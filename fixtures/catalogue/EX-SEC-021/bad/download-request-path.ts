// catalogue EX-SEC-021, bad form (from keur-eval-gaps 8865cfd). hand-written fictional case. A request parameter is part of the path given to res.download; ../ reads any file. Concept from semgrep express-res-sendfile. FICTIONAL.
import type { Request, Response } from 'express';

const INVOICE_DIR = '/srv/acme-corp/invoices';

export function invoice(req: Request, res: Response): void {
  res.download(`${INVOICE_DIR}/${req.params.file}`);
}
