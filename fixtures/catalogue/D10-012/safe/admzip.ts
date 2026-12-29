// catalogue D10-012, safe form: entry count, total size and entry paths are checked first.
import AdmZip from 'adm-zip';
import path from 'node:path';

const ROOT = '/var/app/imports';
app.post('/import', (req, res) => {
  const entries = new AdmZip(req.file.buffer).getEntries();
  if (entries.length > 100) return res.sendStatus(413);
  let total = 0;
  for (const e of entries) {
    total += e.header.size;
    if (total > 10_000_000 || !path.resolve(ROOT, e.entryName).startsWith(ROOT + path.sep)) return res.sendStatus(400);
  }
  res.sendStatus(200);
});
