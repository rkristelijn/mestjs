// catalogue D02-034, bad form. INTENTIONAL (CWE-1321): app code extends built-in prototypes.
Array.prototype.last = function () {
  return this[this.length - 1];
};
String.prototype.shout = function () {
  return this.toUpperCase() + '!';
};
require('./server');
