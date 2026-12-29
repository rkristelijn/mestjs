// catalogue D02-004, bad form. INTENTIONAL (CWE-22): sendFile without a root option.
app.get('/f/:name', (req, res) => res.sendFile(req.params.name));
app.get('/d', (req, res) => res.download(req.query.path));
