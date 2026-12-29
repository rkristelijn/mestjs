// catalogue D09-008, bad form. INTENTIONAL (CWE-693): headers() lacks core set.
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [{ key: 'X-Powered-By-Team', value: 'platform' }],
      },
    ];
  },
};
