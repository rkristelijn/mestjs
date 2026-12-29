// catalogue D09-017, safe form: helmet CSP with report-uri.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    directives: { defaultSrc: ["'self'"], reportUri: ['https://reports.example.invalid/csp'] },
  },
});
