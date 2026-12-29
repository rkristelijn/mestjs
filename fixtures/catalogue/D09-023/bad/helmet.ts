// catalogue D09-023, bad form. INTENTIONAL (CWE-693): removed directives, no object-src.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: { defaultSrc: ["'self'"], pluginTypes: ['application/pdf'], prefetchSrc: ["'self'"] },
  },
});
