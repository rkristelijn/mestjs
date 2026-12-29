// catalogue D03-088, safe form: global regexes replace every match.
function escapeAttr(s) {
  return s.replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
module.exports = { escapeAttr };
