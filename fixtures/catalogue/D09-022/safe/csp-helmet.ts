// catalogue D09-022, safe form: helmet default directives kept.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: { scriptSrc: ["'self'"] },
  },
});
