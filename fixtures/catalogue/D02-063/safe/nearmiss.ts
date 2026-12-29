// catalogue D02-063, safe form: header value is a constant, query only picks a map key.
import express from 'express';
const app = express();
const langs: Record<string, string> = { en: 'en-GB', nl: 'nl-NL' };
app.get('/lang', (req, res) => {
  res.setHeader('X-Lang', langs[String(req.query.lang)] ?? 'en-GB');
  res.end();
});
