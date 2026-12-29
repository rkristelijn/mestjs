// catalogue D09-046, safe form: COOP same-origin-allow-popups on pages.
module.exports = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [{ key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' }],
    },
  ],
};
