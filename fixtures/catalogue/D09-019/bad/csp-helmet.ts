// catalogue D09-019, bad form. INTENTIONAL (CWE-693): unsafe-eval in enforced CSP.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-eval'"],
    },
  },
});
