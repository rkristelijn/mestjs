// catalogue D06-098, bad form. INTENTIONAL (CWE-613): JWT middleware, no revocation.
const { expressjwt: JWT } = require('express-jwt');
module.exports = JWT({ secret: process.env.JWT_SECRET, algorithms: ['HS256'], credentialsRequired: true });
