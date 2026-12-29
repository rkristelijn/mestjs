// catalogue D03-088, bad form. INTENTIONAL (CWE-79): string search replaces only the first quote.
function escapeAttr(s) {
  return s.replace('"', '&quot;').replace('<', '&lt;');
}
module.exports = { escapeAttr };
