// catalogue D07-066, bad form. INTENTIONAL (CWE-798): express-jwt secret literal.
const { expressjwt: jwt } = require('express-jwt');

module.exports = jwt({ secret: 'shhhhhhared-secret', algorithms: ['HS256'] });
