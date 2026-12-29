// catalogue KEUR-NODE-031, bad form. INTENTIONAL (CWE-78): shell true on its own line in the options.
const { spawn } = require('child_process');

function convert(input, output) {
  return spawn('convert', [input, output], {
    stdio: 'inherit',
    shell: true,
  });
}
module.exports = { convert };
