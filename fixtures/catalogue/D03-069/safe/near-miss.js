// catalogue D03-069, safe form: JSON.stringify with explicit < escape, and for a data attribute.
function html(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script>window.__DATA__=${json}</script>`;
}
module.exports = { html };
