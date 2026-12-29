// catalogue D10-012, bad form. INTENTIONAL (CWE-409): uploaded zip extracted with no size or path checks.
import AdmZip from 'adm-zip';

app.post('/import', (req, res) => {
  const zip = new AdmZip(req.file.buffer);
  zip.extractAllTo('/var/app/imports', true);
  res.sendStatus(200);
});
