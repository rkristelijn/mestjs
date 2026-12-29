// catalogue BE-SEC-034, bad form. INTENTIONAL (CWE-1333): nested word quantifier in a RegExp string backtracks exponentially.
const TAGS = new RegExp('^(\\w+)*@$');
module.exports = (s) => TAGS.test(s);
