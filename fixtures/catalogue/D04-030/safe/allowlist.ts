// catalogue D04-030, safe form: the parameter selects from a fixed map.
import type { Request, Response } from 'express';
const TARGETS: Record<string, string> = { account: '/account', orders: '/orders' };
export const done = (req: Request, res: Response) => res.redirect(TARGETS[String(req.query.to)] ?? '/');
