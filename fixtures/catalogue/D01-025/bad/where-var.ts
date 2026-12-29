// catalogue D01-025, bad form. INTENTIONAL (CWE-943): $where via variable.
import type { Request, Response } from 'express';

export async function search(req: Request, res: Response, db: any) {
  const QRY: any = {};
  QRY['$where'] = `this.userId == '${req.body.id}'`;
  res.json(await db.collection('orders').find(QRY).toArray());
}
