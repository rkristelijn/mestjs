// catalogue D02-106, safe form: cells starting with = + - @ tab or NUL are prefixed with a quote.
const safe = (v) => (/^[=+\-@\t\0]/.test(String(v)) ? "'" + v : String(v));
app.get('/export', async (req, res) => {
  const rows = await Contact.find();
  res.type('csv').send(rows.map((r) => [safe(r.name), safe(r.note)].join(',')).join('\n'));
});
