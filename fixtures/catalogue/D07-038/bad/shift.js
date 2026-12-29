// catalogue D07-038, bad form. INTENTIONAL (CWE-327): char code shifting and base64 as encryption.
exports.scramble = (s) =>
  s.split('').map((c) => String.fromCharCode(c.charCodeAt(0) + 3)).join('');
exports.protect = (s) => Buffer.from(s).toString('base64');
