// catalogue D01-095, bad form. INTENTIONAL (CWE-611): custom doctype handler.
const sax = require('sax');
const parser = sax.parser(true);

parser.ondoctype = function (doctype) {
  parser.entities = parser.entities || {};
  console.log('doctype', doctype);
};
parser.write(process.env.XML_INPUT).close();
