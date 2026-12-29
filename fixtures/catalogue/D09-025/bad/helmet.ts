// catalogue D09-025, bad form. INTENTIONAL (CWE-319): upgrade-insecure-requests nulled always.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    directives: { 'upgrade-insecure-requests': null },
  },
});
