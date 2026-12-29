// catalogue D02-062, safe form: constant format string, input as argument.
const util = require('util');
app.get('/log', (req, res) => {
  console.log('msg %s seen', req.query.msg);
  console.log(util.format('user %s', req.query.name));
  res.end();
});
