// catalogue D01-065, bad form. INTENTIONAL (CWE-94): request code in vm2.
const { VM } = require('vm2');

module.exports = (req, res) => {
  const vm = new VM({ timeout: 100 });
  res.send(String(vm.run(req.body.code)));
};
