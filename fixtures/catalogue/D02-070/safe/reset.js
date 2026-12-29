// catalogue D02-070, safe form: host taken from configuration.
app.post('/reset', async (req, res) => {
  const link = 'https://' + process.env.PUBLIC_HOST + '/reset/' + token;
  await mail(req.body.email, link);
  res.sendStatus(204);
});
