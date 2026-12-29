// catalogue D10-048, safe form: single atomic update, only one request can flip used to true.
async function redeem(req, res) {
  const r = await Coupon.updateOne({ code: req.body.code, used: false }, { used: true });
  if (r.modifiedCount === 0) return res.sendStatus(409);
  await applyDiscount(req.user, req.body.code);
  res.sendStatus(200);
}
