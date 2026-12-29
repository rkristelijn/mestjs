// catalogue D10-020, safe form: allErrors false stated explicitly; allErrors true only in a comment.
const Ajv = require('ajv');

// never use allErrors: true on request data
const ajv = new Ajv({ allErrors: false, strict: true });
module.exports = (data) => ajv.validate(schema, data);
