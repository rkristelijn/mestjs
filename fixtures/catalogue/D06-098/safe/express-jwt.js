// catalogue D06-098, safe form: JWT middleware with isRevoked.
const { expressjwt: JWT } = require('express-jwt');
module.exports = JWT({ secret: process.env.JWT_SECRET, algorithms: ['HS256'], isRevoked: checkRevoked });
