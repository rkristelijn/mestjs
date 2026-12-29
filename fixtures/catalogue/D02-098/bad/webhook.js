// catalogue D02-098, bad form. INTENTIONAL (CWE-345): webhook body trusted, no signature.
app.post('/hooks/pay', express.json(), async (req, res) => {
  await orders.markPaid(req.body.orderId);
  res.sendStatus(200);
});
