// catalogue D03-068, bad form. INTENTIONAL (CWE-79): serialize-javascript with unsafe: true.
const serialize = require('serialize-javascript');

function page(state) {
  return '<script>window.__STATE__=' + serialize(state, { unsafe: true }) + '</script>';
}

module.exports = { page };
