var http = require('http');
var fs = require('fs');

http.createServer(function(request, response)
{
    if(request.url === "/html")
    {
        let html = fs.readFileSync('./index.html');
        response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        response.end(html);
    }
    else
    {
        response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        response.end('<h1>Default</h1>');
    }

}).listen(5000, "127.0.0.1", () => console.log('Server running at http://localhost:5000/'));