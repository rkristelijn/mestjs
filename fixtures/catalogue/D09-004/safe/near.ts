// catalogue D09-004, safe form: old helmet({ frameguard: false }) call was removed.
import helmet from 'helmet';

export const headers = helmet({
  contentSecurityPolicy: true,
  strictTransportSecurity: { maxAge: 63072000 },
});
