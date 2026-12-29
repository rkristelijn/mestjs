// catalogue D06-017, safe form: an error text that contains "no user name" is about missing input.
async function login(req, res) {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'no user name or password was given' });
  const user = await users.verify(username, password);
  if (!user) return res.status(401).json({ error: 'invalid credentials' });
  res.json({ ok: true });
}
