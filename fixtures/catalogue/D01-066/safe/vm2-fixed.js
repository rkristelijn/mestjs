// catalogue D01-066, safe form: fixed sandbox object.
const { VM } = require('vm2');

module.exports = (req, res) => {
  const vm = new VM({ sandbox: { x: Number(req.body.x) } });
  res.send(String(vm.run('x + 1')));
};
