// catalogue D01-093, safe form: expat fed a constant document.
const expat = require('node-expat');

module.exports = (req, res) => {
  const parser = new expat.Parser('UTF-8');
  parser.write('<a><b>fixed</b></a>');
  res.sendStatus(200);
};
