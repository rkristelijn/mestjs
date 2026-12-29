// catalogue D09-019, bad form. INTENTIONAL (CWE-693): unsafe-eval in default-src.
const policy = [
  "default-src 'self' 'unsafe-eval'",
  "img-src 'self' data:",
].join('; ');

module.exports = {
  headers: async () => [
    { source: '/(.*)', headers: [{ key: 'Content-Security-Policy', value: policy }] },
  ],
};
