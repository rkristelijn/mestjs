// catalogue D01-023, bad form. INTENTIONAL (CWE-943): the query string is the filter.
import type { Request, Response } from 'express';
import { Order } from './order.model';
export const list = async (req: Request, res: Response) => res.json(await Order.find(req.query));
