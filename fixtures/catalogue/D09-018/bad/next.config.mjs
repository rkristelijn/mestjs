// catalogue D09-018, bad form. INTENTIONAL (CWE-693): inline scripts allowed in the header value.
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; object-src 'none'";
export default {
  async headers() {
    return [{ source: '/(.*)', headers: [{ key: 'Content-Security-Policy', value: csp }] }];
  },
};
