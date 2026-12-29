// catalogue D02-034, safe form: built-in prototypes are frozen at startup.
Object.freeze(Object.prototype);
Object.freeze(Array.prototype);
Object.freeze(Function.prototype);
Object.freeze(String.prototype);
require('./server');
