// catalogue D01-094, safe form: toJson of a constant document.
const XML = require('xml2json');

const defaults = XML.toJson('<config><debug>false</debug></config>');
module.exports = (req, res) => res.json(JSON.parse(defaults));
