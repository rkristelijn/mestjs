// catalogue D02-004, safe form: constant root option.
app.get('/f/:name', (req, res) => res.sendFile(req.params.name, { root: '/srv/files' }));
app.get('/d', (req, res) => res.download('report.pdf', 'report.pdf', { root: '/srv/files' }));
