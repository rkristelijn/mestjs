// catalogue D06-070, bad form. INTENTIONAL (CWE-613): GET logout that only drops the cookie.
router.get('/logout', function (req, res) {
  res.clearCookie('session');
  res.redirect('/login');
});
