// catalogue D09-018, bad form. INTENTIONAL (CWE-693): script-src allows inline scripts.
import helmet from 'helmet';
export const security = helmet({
  contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", "'unsafe-inline'", '*'] } },
});
