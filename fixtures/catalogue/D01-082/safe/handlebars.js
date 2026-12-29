// catalogue D01-082, safe form: compile of a literal, input only as context.
const Handlebars = require('handlebars');

const fn = Handlebars.compile('Hello {{name}}');
module.exports = (req, res) => res.send(fn({ name: req.query.name }));
