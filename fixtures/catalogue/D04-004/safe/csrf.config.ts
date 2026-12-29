// catalogue D04-004, safe form: exact path list, no predicate on raw url.
import { enableCsrfProtection } from './csrf';

export const csrf = enableCsrfProtection({
  exclude: ['/webhooks/stripe'],
  trustedOrigins: ['https://app.example.invalid'],
});
