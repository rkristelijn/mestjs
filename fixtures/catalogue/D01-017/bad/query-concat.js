// catalogue D01-017, bad form. INTENTIONAL (CWE-89): login concatenated.
const models = require('./models');

module.exports = (req, res) => {
  models.sequelize.query("SELECT * FROM Users WHERE login='" + req.body.login + "'")
    .then((rows) => res.json(rows));
};
