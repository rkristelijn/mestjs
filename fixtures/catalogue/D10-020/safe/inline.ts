// catalogue D10-020, safe form: Ajv with default options stops at the first error.
import Ajv from 'ajv';

const ajv = new Ajv();
const validate = ajv.compile(schema);
app.post('/items', (req, res) => {
  if (!validate(req.body)) return res.status(400).json({ error: 'invalid' });
  res.sendStatus(201);
});
