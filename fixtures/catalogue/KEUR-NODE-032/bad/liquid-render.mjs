// catalogue KEUR-NODE-032, bad form. INTENTIONAL (CWE-1336): liquidjs parses a template from the body.
import { Liquid } from 'liquidjs';

const engine = new Liquid();
export async function render(req, res) {
  res.send(await engine.parseAndRender(req.body.tpl, { user: req.user }));
}
