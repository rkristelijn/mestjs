// catalogue D03-069, safe form: serialize-javascript escapes < and U+2028/2029.
const serialize = require('serialize-javascript');

function html(data) {
  return `<script>window.__DATA__=${serialize(data)}</script>`;
}
module.exports = { html };
