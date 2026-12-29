// catalogue D01-054, safe form: strict mode and JSON.parse.
'use strict';

const config = JSON.parse(process.env.APP_CONFIG);
const limit = parseInt(process.env.LIMIT, 10);

module.exports = { config, limit };
