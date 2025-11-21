const http = require("http");

const server = http.createServer((request, response) => 
{
    if(request.method === "POST" && request.url === "/upload") 
    {
        let body = '';

        request.on('data', chunk => { body += chunk; });

        request.on('end', () => {
            console.log("Файл получен от клиента:\n", body);

            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end("Файл успешно получен на сервере!");
        });
    } 
    else 
    {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end("Not Found");
    }
});

server.listen(3000);
