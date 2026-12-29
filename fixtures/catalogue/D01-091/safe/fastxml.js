// catalogue D01-091, safe form: processEntities off, noent only in a comment.
const fastXml = require('fast-xml-parser');

// noent: true and dtdload: true would be unsafe here, so they are not used.
module.exports = function parse(input) {
  const parser = new fastXml.XMLParser({ processEntities: false });
  return parser.parse(input);
};
