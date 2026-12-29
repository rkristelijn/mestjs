// catalogue D03-068, safe form: default serialize-javascript escapes < > and U+2028.
const serialize = require('serialize-javascript');

function page(state) {
  return '<script>window.__STATE__=' + serialize(state) + '</script>';
}

module.exports = { page };
