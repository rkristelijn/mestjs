// catalogue KEUR-NODE-032, bad form. INTENTIONAL (CWE-1336): lodash template compiled from the query.
const _ = require('lodash');

module.exports = (req, res) => {
  const compiled = _.template(req.query.greeting);
  res.send(compiled({ name: 'guest' }));
};
