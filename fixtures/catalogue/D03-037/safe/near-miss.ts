// catalogue D03-037, safe form: plain text type set, literal HTML only otherwise.
import { Request, Response } from 'express';

export function show(req: Request, res: Response) {
  res.type('text/plain');
  res.write(req.params.id);
  res.end();
}
