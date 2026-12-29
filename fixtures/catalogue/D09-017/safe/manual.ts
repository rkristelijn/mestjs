// catalogue D09-017, safe form: report-to with a Reporting-Endpoints header.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Reporting-Endpoints', 'csp="https://reports.example.invalid/csp"');
  res.setHeader('Content-Security-Policy', "default-src 'self'; report-to csp");
  res.send('ok');
}
