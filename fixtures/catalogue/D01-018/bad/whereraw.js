// catalogue D01-018, bad form. INTENTIONAL (CWE-89): query value in whereRaw.
const knex = require('knex')({ client: 'pg' });

module.exports = (req, res) => {
  knex('users').whereRaw("name = '" + req.query.name + "'").then((r) => res.json(r));
};
