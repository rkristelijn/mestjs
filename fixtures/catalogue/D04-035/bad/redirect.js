// catalogue D04-035, bad form. INTENTIONAL (CWE-644): redirect from forwarded host.
module.exports = (req, res) => {
  const host = req.get('x-forwarded-host');
  res.redirect('https://' + host + '/welcome');
};
