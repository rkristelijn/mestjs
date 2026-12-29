// catalogue KEUR-NODE-018, safe form (near miss): the request picks a key, the URL is fixed.
const UPSTREAMS = { billing: 'https://billing.internal.test/status', mail: 'https://mail.internal.test/status' };

export async function proxy(req, res) {
  const url = UPSTREAMS[req.query.service];
  if (!url) return res.sendStatus(404);
  const upstream = await fetch(url);
  res.status(upstream.status).send(await upstream.text());
}
