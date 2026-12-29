// catalogue EX-SEC-020, known FN (needs dataflow): the value is destructured from req.query first, so the sink line never names req. FICTIONAL.
import type { Request, Response } from 'express';

export function search(req: Request, res: Response): void {
  const { q } = req.query;
  res.send(`<p>Results for ${q}</p>`);
}
