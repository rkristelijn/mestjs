// catalogue D01-092, bad form. INTENTIONAL (CWE-611): noent true on upload.
const libxmljs = require('libxmljs');

module.exports = (req, res) => {
  const doc = libxmljs.parseXmlString(req.files.products.data.toString('utf8'), { noent: true, noblanks: true });
  res.send(doc.toString());
};
