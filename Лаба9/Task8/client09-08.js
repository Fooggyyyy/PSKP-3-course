const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "DownloadedFile.png");

const options = 
{
    hostname: "localhost",
    port: 3000,
    path: "/download",
    method: "GET"
};

const request = http.request(options, response => 
{
    if(response.statusCode === 200) 
    {
        const fileStream = fs.createWriteStream(filePath);
        response.pipe(fileStream);

        fileStream.on('finish', () => console.log("Файл успешно загружен и сохранен как DownloadedFile.png"));
        fileStream.on('error', err => console.error("Ошибка при записи файла:", err));
    } 
    else 
    {
        let body = '';
        response.on('data', chunk => body += chunk.toString());
        response.on('end', () => {
            console.log("Ошибка:", response.statusCode, body);
        });
    }
});

request.on('error', err => console.error("Ошибка запроса:", err));
request.end();
