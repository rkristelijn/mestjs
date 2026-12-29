// catalogue D01-037, bad form. INTENTIONAL (CWE-78): shell flag from a variable.
const cp = require('child_process');

function run(bin, args, useShell) {
  return cp.spawnSync(bin, args, { shell: useShell, encoding: 'utf8' });
}
module.exports = { run, viaSh: (cmd) => cp.spawnSync('sh', ['-c', cmd]) };
