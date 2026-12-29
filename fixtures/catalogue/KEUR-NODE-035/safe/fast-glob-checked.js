// catalogue KEUR-NODE-035, safe form (near miss): the year is checked to be four digits first.
const fg = require('fast-glob');

module.exports = async (req, res) => {
  const year = String(req.params.year);
  if (!/^\d{4}$/.test(year)) return res.sendStatus(400);
  res.json(await fg(`reports/${year}/**/*.pdf`));
};
