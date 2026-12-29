// catalogue D09-018, safe form: scripts only from self plus a per-response nonce.
import helmet from 'helmet';
export const security = helmet({
  contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", (_req, res) => `'nonce-${res.locals.nonce}'`] } },
});
