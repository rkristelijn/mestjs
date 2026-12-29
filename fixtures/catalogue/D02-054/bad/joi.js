// catalogue D02-054, bad form. INTENTIONAL (CWE-915): Joi lets every extra key through.
const Joi = require('joi');
const schema = Joi.object({ name: Joi.string().max(100) }).unknown(true);
module.exports.update = (req, res) => {
  const { value } = schema.validate(req.body);
  res.json(value);
};
