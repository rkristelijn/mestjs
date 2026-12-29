// catalogue D02-098, safe form: signature verified, then body parsed with a schema.
app.post('/hooks/pay', express.raw({ type: 'application/json' }), async (req, res) => {
  const event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.WEBHOOK_SECRET);
  const { orderId } = Hook.parse(event.data.object);
  await orders.markPaid(orderId);
  res.sendStatus(200);
});
