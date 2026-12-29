// catalogue D03-072, safe form: svg sanitized with DOMPurify svg profile, shown via img only.
const DOMPurify = require('isomorphic-dompurify');

async function logo(req, res) {
  const svg = await req.app.locals.store.get(req.params.id);
  res.set('Content-Type', 'image/svg+xml');
  res.set('Content-Security-Policy', "default-src 'none'; sandbox");
  res.send(DOMPurify.sanitize(svg, { USE_PROFILES: { svg: true } }));
}
