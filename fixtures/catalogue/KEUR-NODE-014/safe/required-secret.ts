// KEUR-EXPECT-NOT: KEUR-NODE-014
// catalogue KEUR-NODE-014, safe form (from keur-eval-gaps 8865cfd). hand-written fictional look-alike. The key must be set (no fallback); a public value may default to empty. FICTIONAL.
const raw = process.env.ACME_WEBHOOK_SIGNING_KEY;
if (!raw) throw new Error('ACME_WEBHOOK_SIGNING_KEY is required');
export const webhookSigningKey: string = raw;

export const mapsKey = process.env.NEXT_PUBLIC_ACME_MAPS_KEY ?? '';
export const region = process.env.ACME_REGION ?? 'eu-west-1';
