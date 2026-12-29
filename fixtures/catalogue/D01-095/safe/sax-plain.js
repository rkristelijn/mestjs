// catalogue D01-095, safe form: sax without any doctype handler.
const sax = require('sax');
const parser = sax.parser(true);

parser.onopentag = function (node) {
  console.log('tag', node.name);
};
parser.write(process.env.XML_INPUT).close();
