// catalogue EX-SEC-020, safe form (near-miss): same route parameter, sent escaped as HTML or as JSON. FICTIONAL.
import type { Request, Response } from 'express';
import escapeHtml from 'escape-html';

export function notFound(req: Request, res: Response): void {
  res.status(404).send(`<h1>No page called ${escapeHtml(req.params.slug)}</h1>`);
}

export function notFoundApi(req: Request, res: Response): void {
  res.status(404).json({ error: 'not found', slug: req.params.slug });
}
