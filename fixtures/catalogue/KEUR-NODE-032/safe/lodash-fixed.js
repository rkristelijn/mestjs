// catalogue KEUR-NODE-032, safe form (near miss): the template is fixed, the query is the data.
const _ = require('lodash');

const greet = _.template('Hello <%- name %>');
module.exports = (req, res) => res.send(greet({ name: req.query.greeting }));
