// catalogue D01-044, bad form. INTENTIONAL (CWE-78): cat used to read a file.
const { execSync } = require('child_process');

function readConfig(file) {
  return execSync('cat ' + file).toString();
}
module.exports = { readConfig, pack: (d) => execSync(`tar czf out.tgz ${d}`) };
