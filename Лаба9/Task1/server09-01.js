const http = require("http");

const server = http.createServer((request, response) => {
    if(request.url === "/data" && request.method === "GET")
    {
        const data = "Привет с сервера!!!";
        response.writeHead(200, {'content-type' : 'text/plain; charset=utf-8;'})
        response.end(data);
    }
    else
    {
        response.writeHead(404, {'content-type' : 'text/plain; charset=utf-8;'})
        response.end("NotFound")
    }
});

server.listen(3000);