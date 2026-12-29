// catalogue D02-119, safe form: URL regex anchored on both ends, host escaped.
function allowed(url) {
  return /^https?:\/\/example\.com(\/|$)/.test(url);
}
module.exports = { allowed };
