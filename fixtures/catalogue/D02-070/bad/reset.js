// catalogue D02-070, bad form. INTENTIONAL (CWE-644): link built from the Host header.
app.post('/reset', async (req, res) => {
  const link = 'https://' + req.headers.host + '/reset/' + token;
  await mail(req.body.email, link);
  res.sendStatus(204);
});
