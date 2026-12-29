// catalogue D10-067, safe form: strict undefined check and an empty catch on cleanup only.
import fs from 'node:fs';

export function handle(req, res, next) {
  if (req.user === undefined) return res.sendStatus(401);
  try {
    fs.unlinkSync(req.tmpFile);
  } catch {}
  next();
}
