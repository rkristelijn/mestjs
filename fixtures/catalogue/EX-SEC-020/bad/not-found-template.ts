// catalogue EX-SEC-020, bad form. INTENTIONAL (CWE-79): route parameter interpolated into an HTML body. FICTIONAL.
import type { Request, Response } from 'express';

export function notFound(req: Request, res: Response): void {
  res.status(404).send(`<h1>No page called ${req.params.slug}</h1>`);
}
