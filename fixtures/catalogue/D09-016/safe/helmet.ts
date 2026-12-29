// catalogue D09-016, safe form: CSP enforced.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    reportOnly: false,
    directives: { defaultSrc: ["'self'"] },
  },
});
