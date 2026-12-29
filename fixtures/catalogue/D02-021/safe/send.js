// catalogue D02-021, safe form: values mapped through an allowlist.
const files = { a: '/srv/a.pdf', b: '/srv/b.pdf' };
const urls = { home: '/', help: '/help' };
app.get('/dl', (req, res) => res.sendFile(files[req.query.file] ?? '/srv/a.pdf'));
app.get('/go', (req, res) => res.redirect(urls[req.query.url] ?? '/'));
