// catalogue D01-067, safe form: sandbox runs a literal.
const Sandbox = require('sandbox');

module.exports = (req, res) => {
  const s = new Sandbox();
  s.run('1 + 1', (output) => res.send(output.result + String(req.query.code).length));
};
