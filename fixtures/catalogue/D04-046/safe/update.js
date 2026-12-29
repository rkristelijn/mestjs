// catalogue D04-046, safe form: owner from session, order id only picks the row.
const db = require('./db');

module.exports = async (req, res) => {
  await db.Order.update(
    { status: req.body.status },
    { where: { id: req.body.orderId, userId: req.user.id } }
  );
  res.sendStatus(204);
};
