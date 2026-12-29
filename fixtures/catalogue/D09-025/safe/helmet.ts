// catalogue D09-025, safe form: disabled only in development.
import helmet from 'helmet';

const isDevelopment = process.env.NODE_ENV === 'development';

export const csp = helmet({
  contentSecurityPolicy: {
    directives: { 'upgrade-insecure-requests': isDevelopment ? null : [] },
  },
});
