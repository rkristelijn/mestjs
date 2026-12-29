// catalogue D07-066, safe form: secret from environment.
const { expressjwt: jwt } = require('express-jwt');

module.exports = jwt({ secret: process.env.JWT_SECRET, algorithms: ['HS256'] });
