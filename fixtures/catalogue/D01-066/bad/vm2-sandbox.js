// catalogue D01-066, bad form. INTENTIONAL (CWE-94): request object as sandbox.
const { VM } = require('vm2');

module.exports = (req, res) => {
  const vm = new VM({ sandbox: req.body.context });
  res.send(String(vm.run('1 + 1')));
};
