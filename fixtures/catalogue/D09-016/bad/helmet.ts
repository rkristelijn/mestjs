// catalogue D09-016, bad form. INTENTIONAL (CWE-693): CSP stays report-only.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    reportOnly: true,
    directives: { defaultSrc: ["'self'"] },
  },
});
