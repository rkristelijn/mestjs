// catalogue D10-012, bad form. INTENTIONAL (CWE-409): tar extracted with no limits or filter.
import * as tar from 'tar';

app.post('/import', (req, res) => {
  req.pipe(tar.x({ C: '/var/app/imports' }));
  res.sendStatus(202);
});
