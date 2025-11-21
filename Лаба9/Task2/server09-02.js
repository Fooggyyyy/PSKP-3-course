const http = require("http");
const url = require("url");

const server = http.createServer((request, response) => {
    const ParsedUrl = url.parse(request.url, true);

    if(request.method === "GET" && ParsedUrl.pathname === "/data")
    {
        let {x , y} = ParsedUrl.query;
        const data = Number(x) + Number(y);
        response.writeHead(200, {'content-type' : 'text/plain; charset=utf-8;'})
        response.end(data.toString());
    }
    else
    {
        response.writeHead(404, {'content-type' : 'text/plain; charset=utf-8;'})
        response.end("NotFound")
    }
})

server.listen(3000);