// catalogue D09-017, bad form. INTENTIONAL (CWE-693): helmet CSP without reportUri.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: { directives: { defaultSrc: ["'self'"] } },
});
