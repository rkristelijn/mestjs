// catalogue D03-037, bad form. INTENTIONAL (CWE-79): res.write of request param, multi-line.
import { Request, Response } from 'express';

export function show(req: Request, res: Response) {
  res.write('<a href="/u/');
  res.write(req.params.id);
  res.end('">profile</a>');
}
