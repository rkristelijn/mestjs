// catalogue D10-020, bad form. INTENTIONAL (CWE-400): allErrors true passed through a settings object.
const Ajv = require('ajv');

const settings = { allErrors: true, strict: true };
const ajv = new Ajv(settings);
module.exports = (data) => ajv.validate(schema, data);
