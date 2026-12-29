// catalogue D01-018, safe form: whereRaw with a binding.
const knex = require('knex')({ client: 'pg' });

module.exports = (req, res) => {
  knex('users').whereRaw('name = ?', [req.query.name]).then((r) => res.json(r));
};
