// catalogue D01-063, safe form: vm runs a constant script.
const vm = require('vm');

module.exports = (req, res) => {
  const out = vm.runInNewContext('a + b', { a: Number(req.body.a), b: 2 });
  res.send(String(out));
};
