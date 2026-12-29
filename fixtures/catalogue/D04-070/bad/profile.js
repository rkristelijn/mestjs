// catalogue D04-070, bad form. INTENTIONAL (CWE-807): admin flag from body.
module.exports = (req, res) => {
  if (req.body.isAdmin) {
    return res.json({ secret: 'admin data' });
  }
  res.status(403).end();
};
