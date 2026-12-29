// catalogue D05-008, bad form. INTENTIONAL (CWE-918): axios follows up to 10 redirects.
const axios = require('axios');
module.exports = async function load(res) {
  const r = await axios.get('https://example.invalid/feed', { maxRedirects: 10 });
  res.send(r.data);
};
