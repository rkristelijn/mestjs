// catalogue D08-003, bad form. INTENTIONAL (CWE-532): submitted password logged at login.
const logger = require('./logger');
module.exports = (req, res) => {
  logger.info(req.body);
  res.status(401).end();
};
