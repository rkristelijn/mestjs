// catalogue D01-009, bad form. INTENTIONAL (CWE-89): blocklist without return.
const mysql = require('mysql2');

module.exports = (req, res, conn) => {
  if (req.body.email.match(/.*['-;].*/)) { res.status(451); }
  conn.query('SELECT * FROM users WHERE email = ' + mysql.escape(req.body.email));
};
