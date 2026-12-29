// catalogue D02-106, bad form. INTENTIONAL (CWE-1236): user fields written to CSV as is.
app.get('/export', async (req, res) => {
  const rows = await Contact.find();
  res.setHeader('Content-Type', 'text/csv');
  res.send(rows.map((r) => [r.name, r.note].join(',')).join('\n'));
});
