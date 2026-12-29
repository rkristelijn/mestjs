// catalogue D09-023, safe form: helmet defaults carry objectSrc and baseUri.
import helmet from 'helmet';

export const csp = helmet({
  contentSecurityPolicy: { useDefaults: true, directives: { imgSrc: ["'self'", 'data:'] } },
});
