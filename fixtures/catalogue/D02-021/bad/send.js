// catalogue D02-021, bad form. INTENTIONAL (CWE-22): request values reach sendFile and redirect.
app.get('/dl', (req, res) => res.sendFile(req.query.file));
app.get('/go', (req, res) => res.redirect(req.query.url));
