// catalogue D10-017, safe form: loop bound is a constant, body length only logged.
const MAX = 100;

app.post('/tags', (req, res) => {
  const out = [];
  for (let i = 0; i < MAX && i < 10; i++) out.push(i);
  console.log('received', req.body.length);
  res.json(out);
});
