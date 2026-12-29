// KEUR-EXPECT-NOT: EX-SEC-021
// catalogue EX-SEC-021, safe form (from keur-eval-gaps 8865cfd). hand-written fictional look-alike. A fixed file name, and a base name served from a fixed root. FICTIONAL.
import type { Request, Response } from 'express';
import * as path from 'path';

const INVOICE_DIR = '/srv/acme-corp/invoices';

export function terms(_req: Request, res: Response): void {
  res.download(path.join(INVOICE_DIR, 'terms.pdf'));
}

export function invoice(req: Request, res: Response): void {
  res.sendFile(path.basename(String(req.params.file)), { root: INVOICE_DIR });
}
