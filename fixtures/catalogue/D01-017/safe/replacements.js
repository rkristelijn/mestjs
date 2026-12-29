// catalogue D01-017, safe form: replacements for the login value.
const models = require('./models');

module.exports = (req, res) => {
  models.sequelize.query('SELECT * FROM Users WHERE login = :login', { replacements: { login: req.body.login } })
    .then((rows) => res.json(rows));
};
