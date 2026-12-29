// catalogue KEUR-NODE-030, bad form. INTENTIONAL (CWE-22): JSZip entry name used as write target.
const JSZip = require('jszip');
const fs = require('fs');

async function unpack(buf, dest) {
  const zip = await JSZip.loadAsync(buf);
  for (const file of Object.values(zip.files)) {
    fs.writeFileSync(dest + '/' + file.name, await file.async('nodebuffer'));
  }
}
module.exports = { unpack };
