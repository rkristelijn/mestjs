// catalogue D01-025, safe form: $where with a constant string only.
import type { Request, Response } from 'express';

export async function search(req: Request, res: Response, db: any) {
  const filter = { $where: 'this.total > this.paid', owner: String(req.body.id) };
  res.json(await db.collection('orders').find(filter).toArray());
}
