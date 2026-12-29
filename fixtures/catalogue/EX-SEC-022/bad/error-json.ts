// catalogue EX-SEC-022, bad form. INTENTIONAL (CWE-209): the stack trace is returned to the client.
import type { NextFunction, Request, Response } from 'express';

export function onError(err: Error, _req: Request, res: Response, _next: NextFunction) {
  res.status(500).json({ message: err.message, stack: err.stack });
}
