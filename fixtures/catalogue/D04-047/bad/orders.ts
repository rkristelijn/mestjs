// catalogue D04-047, bad form. INTENTIONAL (CWE-639): tenant id from request body.
import { Request, Response } from 'express';
import { db } from './db';

export async function list(req: Request, res: Response) {
  const rows = await db.order.findMany({ where: { tenantId: req.body.tenantId } });
  res.json(rows);
}
