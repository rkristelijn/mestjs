// catalogue D01-038, safe form: shelljs exec with a literal command.
const shell = require('shelljs');

module.exports = (req, res) => {
  const out = shell.exec('git rev-parse HEAD');
  res.send(out.stdout + String(req.query.host).length);
};
