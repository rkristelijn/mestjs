// catalogue D01-037, safe form: execFile and a shell word only in text.
const { execFile } = require('child_process');

const note = 'we never pass shell: true here';
execFile('git', ['status', '--short'], (err, out) => {
  console.log(note, err ? 'failed' : out);
});
