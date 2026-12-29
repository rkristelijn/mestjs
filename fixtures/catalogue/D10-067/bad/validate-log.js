// catalogue D10-067, bad form. INTENTIONAL (CWE-636): validation error is logged, flow continues.
const { validate } = require('./schema');

async function create(req, res) {
  try {
    validate(req.body);
  } catch (e) {
    console.error(e);
  }
  await save(req.body);
  res.sendStatus(201);
}
