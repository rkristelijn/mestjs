// catalogue D09-022, bad form. INTENTIONAL (CWE-693): CSP lacks baseline directives.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: { scriptSrc: ["'self'"] },
  },
});
