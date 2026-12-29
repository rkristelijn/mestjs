// catalogue D01-063, bad form. INTENTIONAL (CWE-94): request code to vm.
const vm = require('vm');

module.exports = (req, res) => {
  const out = vm.runInNewContext(req.body.code, { console });
  res.send(String(out));
};
