// catalogue D09-019, safe form: script-src without unsafe-eval.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
});
