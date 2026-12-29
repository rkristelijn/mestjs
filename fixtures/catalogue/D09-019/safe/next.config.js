// catalogue D09-019, safe form: unsafe-eval only in development builds.
const isDev = process.env.NODE_ENV === 'development';
const policy = `default-src 'self'; script-src 'self'${isDev ? " 'unsafe-eval'" : ''}`;

module.exports = {
  headers: async () => [
    { source: '/(.*)', headers: [{ key: 'Content-Security-Policy', value: policy }] },
  ],
};
