// catalogue D04-070, safe form: isAdmin in body is only echoed, not trusted.
module.exports = (req, res) => {
  const flag = req.body.isAdmin;
  if (req.session.user.isAdmin) {
    return res.json({ secret: 'admin data', requested: flag });
  }
  res.status(403).end();
};
