// stock.router.ts — Express router for stock/inventory endpoints
//
// KEUR-EXPECT: KEUR-SQLI-002 SEC-040 SEC-036
// KEUR-CATEGORY: security
// KEUR-OWASP: A01-broken-access-control A03-injection A04-insecure-design
// KEUR-NOTE: self-authored vulnerable fixture (mestjs/stock). Verified targets
//   for keur Express rules. Deliberate security gaps below — do NOT copy.
//
// Intentional gaps in this file:
//   - GET /stock/search: user input reflected raw in response without sanitisation (XSS risk)
//   - GET /stock/:sku: no auth check — any caller can query any SKU
//   - POST /stock/:sku/adjust: no auth, no input validation, no rate limiting
//   - GET /stock/debug: leaks internal store state (info disclosure)

import { Router, Request, Response } from 'express';
import { getAll, getBySku, getAvailable, updateQuantity } from './stock.store';

export const stockRouter = Router();

// GET /stock — list all items
stockRouter.get('/', (_req: Request, res: Response) => {
  res.json(getAll());
});

// GET /stock/search?q=<term>
// INTENTIONAL: user input echoed back without sanitisation — reflected XSS in
// JSON context and downstream HTML renders. No rate limiting.
stockRouter.get('/search', (req: Request, res: Response) => {
  // INTENTIONAL (SEC-XSS): raw req.query.q in response
  const q = req.query['q'] as string;
  const results = getAll().filter((s) =>
    s.name.toLowerCase().includes((q ?? '').toLowerCase())
  );
  // Echo the query back — deliberate reflected XSS seed
  res.json({ query: q, results });
});

// GET /stock/:sku — check availability for a single SKU
// INTENTIONAL (SEC-040): no authentication or authorisation guard
stockRouter.get('/:sku', (req: Request, res: Response) => {
  const { sku } = req.params;
  const item = getBySku(sku);
  if (!item) {
    return res.status(404).json({ error: 'SKU not found', sku });
  }
  return res.json({ sku: item.sku, name: item.name, available: getAvailable(sku) });
});

// POST /stock/:sku/adjust  body: { delta: number }
// INTENTIONAL (SEC-040): no auth, no rate limiting, no input validation
// Any caller can bump stock by any amount (positive or negative).
stockRouter.post('/:sku/adjust', (req: Request, res: Response) => {
  const { sku } = req.params;
  // INTENTIONAL: req.body.delta accepted as-is — no type/range check
  const delta = Number(req.body?.delta);
  const updated = updateQuantity(sku, delta);
  if (!updated) {
    return res.status(404).json({ error: 'SKU not found', sku });
  }
  return res.json(updated);
});

// GET /stock/debug — dumps full internal state
// INTENTIONAL: information disclosure — internal warehouse data exposed
stockRouter.get('/debug/state', (_req: Request, res: Response) => {
  // INTENTIONAL (SEC-033): full internal state including reserved quantities
  res.json({ store: getAll(), pid: process.pid, env: process.env['NODE_ENV'] });
});
