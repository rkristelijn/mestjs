// catalogue D06-017, safe form: detail goes to the log, client sees generic text.
function handleLoginRequest(req, res) {
  const user = users[req.body.name];
  if (!user) logger.info('unknown user');
  if (!user || user.pw !== hash(req.body.password)) return res.status(401).send('invalid credentials');
  res.send('welcome');
}
