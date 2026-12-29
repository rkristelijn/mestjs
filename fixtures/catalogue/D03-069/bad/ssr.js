// catalogue D03-069, bad form. INTENTIONAL (CWE-79): raw JSON.stringify inside inline script.
function html(data) {
  return `<script>window.__DATA__=${JSON.stringify(data)}</script>`;
}
module.exports = { html };
