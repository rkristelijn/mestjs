// catalogue D10-086, bad form. INTENTIONAL (CWE-20): request body asserted to a type, not checked.
app.post('/orders', async (req, res) => {
  const dto = req.body as unknown as CreateOrder;
  const data = (await fetch(url).then((r) => r.json())) as Order;
  res.json(await svc.create(dto, data));
});
