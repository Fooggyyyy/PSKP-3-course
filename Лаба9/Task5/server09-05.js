const http = require("http");

const server = http.createServer((request, response) => 
{
    if(request.method === "POST" && request.url === "/xml") 
    {
        let body = '';

        request.on('data', chunk => { body += chunk; });

        request.on('end', () => {
            const idMatch = body.match(/<request\s+id="(\d+)"\s*>/);
            const requestId = idMatch ? idMatch[1] : '0';
            const xMatches = [...body.matchAll(/<x\s+value="(\d+)"/g)];
            const sumX = xMatches.reduce((acc, m) => acc + parseInt(m[1]), 0);
            const mMatches = [...body.matchAll(/<m\s+value="([^"]+)"/g)];
            const concatM = mMatches.map(m => m[1]).join('');

            const responseXML = `<response id="33" request="${requestId}"><sum element="x" result="${sumX}"/><concat element="m" result="${concatM}"/></response>`;

            response.writeHead(200, {'Content-Type': 'application/xml; charset=utf-8'});
            response.end(responseXML);
        });
    } 
    else 
    {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end("Not Found");
    }
});

server.listen(3000);
