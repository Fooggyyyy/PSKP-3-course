var http = require("http");

http.createServer(function(request, response)
{
    if(request.url === "/api/name"){
        response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end('<h1>Гулецкий Прохор Олегович </h1>');
    }
    else
    {
        response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        response.end('<h1>Default</h1>');
    }
}).listen(5000, "127.0.0.1", () => console.log('Server running at http://localhost:5000/'));