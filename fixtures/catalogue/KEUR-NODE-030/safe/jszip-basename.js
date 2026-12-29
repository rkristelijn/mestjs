// catalogue KEUR-NODE-030, safe form (near miss): only the base name is kept, and a file name
// that is not an archive entry is written.
const JSZip = require('jszip');
const fs = require('fs');
const path = require('path');

async function unpack(buf, dest, reportName) {
  const zip = await JSZip.loadAsync(buf);
  const names = [];
  for (const entry of Object.values(zip.files)) {
    const safeName = path.basename(entry.name);
    if (!/^[\w.-]+$/.test(safeName)) continue;
    fs.writeFileSync(path.join(dest, safeName), await entry.async('nodebuffer'));
    names.push(safeName);
  }
  fs.writeFileSync(path.join(dest, reportName), names.join('\n'));
}
module.exports = { unpack };
