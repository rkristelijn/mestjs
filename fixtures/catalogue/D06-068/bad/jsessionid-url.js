// catalogue D06-068, bad form. INTENTIONAL (CWE-598): session id in the URL and destructured from it.
function link(path, sid) { return `${path}?sid=${sid}`; }
app.get('/resume', async (req, res) => {
  const { sessionId } = req.query;
  res.json(await sessions.get(sessionId));
});
