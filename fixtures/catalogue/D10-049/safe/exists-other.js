// catalogue D10-049, safe form: directory created with recursive, file opened with the wx flag, stat used only for the size.
const fs = require('fs');

function save(dir, name, data) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/${name}`, data, { flag: 'wx' });
  const size = fs.statSync(dir).size;
  console.log('dir size', size);
}
