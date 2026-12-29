// catalogue D04-035, safe form: host header only logged, redirect is canonical.
module.exports = (req, res) => {
  console.log(req.get('host'));
  res.redirect(process.env.PUBLIC_BASE_URL + '/welcome');
};
