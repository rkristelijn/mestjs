// catalogue D01-082, bad form. INTENTIONAL (CWE-1336): compile of request text.
const pug = require('pug');
const Handlebars = require('handlebars');

module.exports = (req, res) => {
  const fn = req.query.engine === 'pug' ? pug.compile(req.query.src) : Handlebars.compile(req.query.src);
  res.send(fn({ name: 'guest' }));
};
