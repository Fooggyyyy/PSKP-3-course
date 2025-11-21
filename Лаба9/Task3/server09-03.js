const http = require("http");

const server = http.createServer((request, response) => {
    if(request.method === "POST" && request.url === "/post")
    {
        let body = '';
        request.on('data', chunk => { body += chunk});
        request.on('end', () => {
            const {x, y, s} = JSON.parse(body);
            const data = 
            {
                "x + y": Number(x) + Number(y),
                "y - s": Number(y) - Number(s),
                "x * s": Number(y) * Number(s),
                "s / y": Number(s) / Number(y)
            }
            response.writeHead(200, {'Content-type' : 'application/json; charset=utf-8'} )
            response.end(JSON.stringify(data));
        });
    }
    else
    {
        response.writeHead(404, {'Content-type' : 'text/plain; charset=utf-8;'} )
        response.end("NotFound");
    }
})

server.listen(3000);