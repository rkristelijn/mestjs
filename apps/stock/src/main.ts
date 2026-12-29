/**
 * stock — pure Express/TypeScript inventory microservice.
 *
 * INTENTIONALLY INSECURE — mestjs fixture for keur Express rule testing.
 * Do NOT deploy. Do NOT copy patterns from this file into real code.
 *
 * KEUR-EXPECT: EX-SEC-010 EX-SEC-011 EX-SEC-012 WEB-SEC-016 SEC-036
 * KEUR-CATEGORY: security
 * KEUR-OWASP: A05-security-misconfiguration A04-insecure-design
 * KEUR-NOTE: self-authored (mestjs/stock), target for keur Express rules.
 *
 * Intentional security gaps in this bootstrap:
 *   #EX-SEC-010  helmet() is never registered — responses ship without
 *                X-Frame-Options, X-Content-Type-Options, CSP, etc.
 *   #EX-SEC-011  express.json() has no size limit — DoS via large payloads
 *                (CVE-2024-45590 class of issue)
 *   #EX-SEC-012  X-Powered-By header not disabled — server fingerprinting
 *                (Express default is to advertise "X-Powered-By: Express")
 *   #WEB-SEC-016 CORS wide open: origin: '*' — any origin may call this API
 *   #SEC-036     no rate limiting on any route including /stock search
 */

import express from 'express';
import cors from 'cors';
import { stockRouter } from './app/stock.router';

const app = express();

// INTENTIONAL (EX-SEC-011): no size limit on the JSON body parser.
// Correct: express.json({ limit: '100kb' })
app.use(express.json());

// INTENTIONAL (WEB-SEC-016): wildcard CORS — any origin may call this API.
// Correct: cors({ origin: ['https://shop.example.com'] })
app.use(cors({ origin: '*' }));

// INTENTIONAL (EX-SEC-010): helmet() is never registered.
// The line below is deliberately absent:
//   app.use(helmet());

// INTENTIONAL (EX-SEC-012): X-Powered-By is not disabled.
// Express advertises itself via the X-Powered-By response header by default.
// Correct: app.disable('x-powered-by')

app.use('/stock', stockRouter);

// Health check — no auth needed, intentionally public
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'stock' });
});

const port = process.env['PORT'] ?? 3003;
app.listen(port, () => {
  console.log(`📦 stock service running on http://localhost:${port}`);
});
