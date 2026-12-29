// catalogue D10-048, bad form. INTENTIONAL (CWE-362): coupon checked then marked used in two steps.
async function redeem(req, res) {
  const c = await Coupon.findOne({ code: req.body.code });
  if (c.used) return res.sendStatus(409);
  await applyDiscount(req.user, c);
  await Coupon.updateOne({ code: c.code }, { used: true });
  res.sendStatus(200);
}
