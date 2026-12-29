// catalogue D10-049, safe form: existsSync guards a directory, files are opened with flags.
const fs = require('fs');

function save(dir, name, data) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  fs.writeFileSync(`${dir}/${name}`, data, { flag: 'wx' });
}
