const http = require('http');
const path = require('path');
const serveStatic = require('./m07-01');

const staticDir = path.join(__dirname, 'static');

const server = http.createServer(serveStatic(staticDir));

server.listen(5000);
