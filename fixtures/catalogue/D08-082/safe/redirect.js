// catalogue D08-082, safe form: http server only redirects to https.
const http = require('http');
http.createServer((req, res) => {
  res.writeHead(301, { Location: 'https://example.invalid' + req.url });
  res.end();
}).listen(80);
