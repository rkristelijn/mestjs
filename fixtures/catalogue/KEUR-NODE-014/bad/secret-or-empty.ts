// catalogue KEUR-NODE-014, bad form (from keur-eval-gaps 8865cfd). hand-written fictional case. A signing key falls back to an empty string with || when the variable is unset (CWE-1188). FICTIONAL.
import { createHmac } from 'crypto';

const webhookSigningKey = process.env.ACME_WEBHOOK_SIGNING_KEY || '';

export function sign(body: string): string {
  return createHmac('sha256', webhookSigningKey).update(body).digest('hex');
}
