// catalogue D02-026, safe form: recursive merge skips the three dangerous keys.
function merge(dst, src) {
  for (const k in src) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (typeof src[k] === 'object') merge(dst[k], src[k]);
    else dst[k] = src[k];
  }
  return dst;
}
module.exports = merge;
