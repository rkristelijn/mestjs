// catalogue D05-051, safe form: explicit allow-headers list, max-age 7200.
module.exports = (req, res, next) => {
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '7200');
  next();
};
