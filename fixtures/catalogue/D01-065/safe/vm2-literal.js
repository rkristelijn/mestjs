// catalogue D01-065, safe form: vm2 runs a literal script.
const { VM } = require('vm2');

module.exports = (req, res) => {
  const vm = new VM({ timeout: 100, sandbox: { n: Number(req.body.n) } });
  res.send(String(vm.run('n * 2')));
};
