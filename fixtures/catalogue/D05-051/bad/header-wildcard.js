// catalogue D05-051, bad form. INTENTIONAL (CWE-942): wildcard allow-headers set by hand.
module.exports = (req, res, next) => {
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Max-Age', '604800');
  next();
};
