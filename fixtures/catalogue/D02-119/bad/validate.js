// catalogue D02-119, bad form. INTENTIONAL (CWE-185): URL regex without anchors.
function allowed(url) {
  return /https?:\/\/example\.com/.test(url);
}
module.exports = { allowed };
