// catalogue D01-067, bad form. INTENTIONAL (CWE-94): request code in sandbox.
const Sandbox = require('sandbox');

module.exports = (req, res) => {
  const s = new Sandbox();
  s.run(req.query.code, (output) => res.send(output.result));
};
