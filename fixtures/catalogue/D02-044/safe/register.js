// catalogue D02-044, safe form: fields picked one by one, role forced to customer.
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.create({ email, password, role: 'customer' });
  res.status(201).json({ id: user.id });
});
