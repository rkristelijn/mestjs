// catalogue D09-004, bad form. INTENTIONAL (CWE-693): CSP and HSTS disabled.
const helmet = require('helmet');

module.exports = [
  helmet.contentSecurityPolicy(false),
  helmet({ strictTransportSecurity: false, xContentTypeOptions: false }),
];
