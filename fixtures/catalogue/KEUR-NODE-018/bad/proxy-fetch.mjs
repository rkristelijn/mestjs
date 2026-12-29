// catalogue KEUR-NODE-018, bad form. INTENTIONAL (CWE-918): base URL plus path from the query.
export async function proxy(req, res) {
  const url = 'http://' + req.query.host + '/status';
  const upstream = await fetch(url);
  res.status(upstream.status).send(await upstream.text());
}
