// catalogue D09-047, bad form. INTENTIONAL (CWE-693): COEP unsafe-none.
module.exports = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [{ key: 'Cross-Origin-Embedder-Policy', value: 'unsafe-none' }],
    },
  ],
};
