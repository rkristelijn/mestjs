// catalogue D04-004, bad form. INTENTIONAL (CWE-352): predicate skip on raw url.
import { enableCsrfProtection } from './csrf';

export const csrf = enableCsrfProtection({
  exclude: (req) => req.url.startsWith('/public/'),
});
