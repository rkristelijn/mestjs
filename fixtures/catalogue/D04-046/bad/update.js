// catalogue D04-046, bad form. INTENTIONAL (CWE-639): owner id from request body.
const db = require('./db');

module.exports = async (req, res) => {
  await db.Order.update(
    { status: req.body.status },
    { where: { id: req.body.orderId, userId: req.body.userId } }
  );
  res.sendStatus(204);
};
