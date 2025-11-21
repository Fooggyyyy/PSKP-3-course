const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((request, response) => 
{
    if(request.method === "POST" && request.url === "/upload") 
    {
        const filePath = path.join(__dirname, "ReceivedFile.png");
        const fileStream = fs.createWriteStream(filePath);

        request.pipe(fileStream); 

        request.on('end', () => 
        {
            console.log("Файл успешно получен и сохранен как ReceivedFile.png");
            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end("Файл успешно получен!");
        });

    } 
    else 
    {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end("Not Found");
    }
});

server.listen(3000);
