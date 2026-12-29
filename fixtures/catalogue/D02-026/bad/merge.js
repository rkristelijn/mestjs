// catalogue D02-026, bad form. INTENTIONAL (CWE-1321): recursive merge without key guard.
function merge(dst, src) {
  for (const k in src) {
    if (typeof src[k] === 'object') merge(dst[k], src[k]);
    else dst[k] = src[k];
  }
  return dst;
}
module.exports = merge;
