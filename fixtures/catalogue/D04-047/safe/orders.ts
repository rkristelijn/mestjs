// catalogue D04-047, safe form: tenant id comes from the session.
import { Request, Response } from 'express';
import { db } from './db';

export async function list(req: any, res: Response) {
  const rows = await db.order.findMany({ where: { tenantId: req.session.tenantId } });
  res.json(rows);
}
