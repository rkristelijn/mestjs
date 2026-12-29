// catalogue EX-SEC-022, safe form (near miss): an error page with a fixed text and only the status code.
module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).render('error', {
    error: { status, text: status === 404 ? 'Not found' : 'Server error' },
  });
};
