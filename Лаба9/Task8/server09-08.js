const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((request, response) => 
{
    if(request.method === "GET" && request.url === "/download") 
    {
        const filePath = path.join(__dirname, "MyFile.png");

        fs.access(filePath, fs.constants.F_OK, (err) => 
        {
            if(err) 
            {
                response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
                response.end("Файл не найден");
            } 
            else 
            {
                response.writeHead(200, 
                {
                    'Content-Type': 'application/octet-stream',
                    'Content-Disposition': 'attachment; filename="MyFile.png"'
                });

                const fileStream = fs.createReadStream(filePath);
                fileStream.pipe(response);

                fileStream.on('end', () => console.log("Файл успешно отправлен клиенту"));
            }
        });
    } 
    else 
    {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end("Not Found");
    }   
});

server.listen(3000);
