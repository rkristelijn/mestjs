// catalogue D02-063, safe form: CR, LF, NUL rejected, ASCII only.
app.get('/lang', (req, res) => {
  const v = String(req.query.lang);
  if (!/^[A-Za-z-]{2,10}$/.test(v)) return res.sendStatus(400);
  res.setHeader('X-Lang', v);
  res.end();
});
