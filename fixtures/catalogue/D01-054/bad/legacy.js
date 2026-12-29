// catalogue D01-054, bad form. INTENTIONAL (CWE-95): no strict mode, eval parse.
var config = eval('(' + process.env.APP_CONFIG + ')');
var limit = eval(process.env.LIMIT);

function parse(text) {
  return new Function('return ' + text)();
}
module.exports = { config: config, limit: limit, parse: parse };
