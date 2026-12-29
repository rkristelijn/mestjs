// catalogue D07-003, bad form. INTENTIONAL (CWE-521): password limited to ASCII.
function check(password) {
  if (!/^[\x20-\x7e]+$/.test(password)) throw new Error('ascii only');
  return Buffer.from(password, 'ascii');
}
module.exports = { check, short: (p) => p.substring(0, 8) };
