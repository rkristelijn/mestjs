// catalogue D05-008, safe form: axios maxRedirects 0, redirects are refused.
const axios = require('axios');
module.exports = async function load(res) {
  const r = await axios.get('https://example.invalid/feed', { maxRedirects: 0 });
  res.json({ count: r.data.items.length });
};
