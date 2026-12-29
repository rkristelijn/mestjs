// catalogue EX-SEC-022, safe form: error logged on the server, generic answer with a correlation id.
import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export function onError(err: Error, _req: Request, res: Response, _next: NextFunction) {
  const id = randomUUID();
  console.error(id, err.stack);
  res.status(500).json({ message: 'Something went wrong', id });
}
