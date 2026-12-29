// catalogue D01-023, safe form: the filter uses a typed scalar.
import type { Request, Response } from 'express';
import { Order } from './order.model';
export const list = async (req: Request, res: Response) => res.json(await Order.find({ status: String(req.query.status ?? 'open') }));
