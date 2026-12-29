// catalogue D01-094, safe form: toJson on another object, no xml2json.
import type { Money } from './money';

export function show(req: any, res: any, m: Money) {
  res.json(m.toJson(req.body.currency));
}
