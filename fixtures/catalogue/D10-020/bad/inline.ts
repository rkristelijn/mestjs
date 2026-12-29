// catalogue D10-020, bad form. INTENTIONAL (CWE-400): Ajv built with allErrors true, used on request data.
import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true });
const validate = ajv.compile(schema);
app.post('/items', (req, res) => {
  if (!validate(req.body)) return res.status(400).json(validate.errors);
  res.sendStatus(201);
});
