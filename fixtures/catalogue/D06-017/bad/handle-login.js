// catalogue D06-017, bad form. INTENTIONAL (CWE-204): handleLoginRequest leaks which field failed.
function handleLoginRequest(req, res) {
  const user = users[req.body.name];
  if (!user) return res.send('Unknown user');
  if (user.pw !== hash(req.body.password)) return res.send('Bad password');
  res.send('welcome');
}
