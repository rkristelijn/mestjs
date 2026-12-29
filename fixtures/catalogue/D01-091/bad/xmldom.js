// catalogue D01-091, bad form. INTENTIONAL (CWE-611): DOCTYPE accepted from users.
const { DOMParser } = require('xmldom');
const fastXml = require('fast-xml-parser');

module.exports = function parse(input) {
  const parser = new fastXml.XMLParser({ processEntities: true, allowBooleanAttributes: true });
  const dom = new DOMParser().parseFromString(input, 'text/xml');
  return { dom, data: parser.parse(input) };
};
