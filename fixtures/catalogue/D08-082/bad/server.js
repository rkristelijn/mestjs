// catalogue D08-082, bad form. INTENTIONAL (CWE-319): plain http server for public service.
const http = require('http');
const app = require('./app');
http.createServer(app).listen(80, () => {
  console.log('listening on 80');
});
