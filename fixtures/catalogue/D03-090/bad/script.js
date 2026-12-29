// catalogue D03-090, bad form. INTENTIONAL (CWE-79): one pass removal lets <scr<scriptipt through.
function clean(comment) {
  return comment.replace(/<script/gi, '');
}
module.exports = { clean };
