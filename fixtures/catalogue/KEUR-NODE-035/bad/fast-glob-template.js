// catalogue KEUR-NODE-035, bad form. INTENTIONAL (CWE-22): request value inside a template pattern.
const fg = require('fast-glob');

module.exports = async (req, res) => {
  const files = await fg(`reports/${req.params.year}/**/*.pdf`);
  res.json(files);
};
