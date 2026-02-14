const http = require('http');

http.createServer((req, res) => {
  res.end("PUABO Gateway Online");
}).listen(8080);
