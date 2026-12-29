// catalogue EX-SEC-022, bad form. INTENTIONAL (CWE-209): the raw error object is sent back.
const db = require('./db');

module.exports = (req, res) => {
  db.query('SELECT * FROM orders WHERE id = ?', [req.params.id], (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
};
