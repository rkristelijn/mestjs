// catalogue KEUR-NODE-014, safe form (near-miss): an empty fallback for a public browser key and for a non-secret setting. FICTIONAL.
const mapsApiKey = process.env.NEXT_PUBLIC_MAPS_API_KEY ?? '';
const logPrefix = process.env.LOG_PREFIX || '';

export function config(): { mapsApiKey: string; logPrefix: string } {
  return { mapsApiKey, logPrefix };
}
