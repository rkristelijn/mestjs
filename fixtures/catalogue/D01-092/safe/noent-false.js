// catalogue D01-092, safe form: noent false on upload.
const libxmljs = require('libxmljs');

module.exports = (req, res) => {
  const doc = libxmljs.parseXmlString(req.files.products.data.toString('utf8'), { noent: false, noblanks: true });
  res.send(doc.toString());
};
