// catalogue D01-094, bad form. INTENTIONAL (CWE-611): request XML to toJson.
const XML = require('xml2json');

module.exports = (req, res) => {
  res.json(XML.toJson(req.body.xml));
};
