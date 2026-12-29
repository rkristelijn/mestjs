// catalogue D01-038, bad form. INTENTIONAL (CWE-78): request value to shelljs.
const shell = require('shelljs');

module.exports = (req, res) => {
  const out = shell.exec('ping -c 1 ' + req.query.host);
  res.send(out.stdout);
};
