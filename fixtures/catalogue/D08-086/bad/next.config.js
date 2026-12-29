// catalogue D08-086, bad form. INTENTIONAL (CWE-524): authenticated pages cached publicly.
module.exports = {
  async headers() {
    return [{
      source: '/dashboard/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, s-maxage=600' }],
    }];
  },
};
