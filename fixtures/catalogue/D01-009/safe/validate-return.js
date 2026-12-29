// catalogue D01-009, safe form: validation returns, placeholders still used.
module.exports = (req, res, conn) => {
  if (req.body.email.match(/.*['-;].*/)) { return res.status(451).end(); }
  conn.query('SELECT * FROM users WHERE email = ?', [req.body.email]);
};
