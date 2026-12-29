// catalogue D01-093, bad form. INTENTIONAL (CWE-611): request data to expat.
const expat = require('node-expat');

module.exports = (req, res) => {
  const parser = new expat.Parser('UTF-8');
  parser.on('text', (t) => console.log(t));
  parser.write(req.body.xml);
  res.sendStatus(200);
};
