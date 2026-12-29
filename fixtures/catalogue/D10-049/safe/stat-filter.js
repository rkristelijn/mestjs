// catalogue D10-049, safe form: stat is used to filter directories, and a different file is read by a later handler.
const fs = require('fs');
const path = require('path');

const dirs = fs.readdirSync('packages').filter((d) => fs.statSync(path.join('packages', d)).isDirectory());
module.exports = dirs.map((d) => fs.readFileSync(path.join('packages', d, 'package.json'), 'utf8'));
