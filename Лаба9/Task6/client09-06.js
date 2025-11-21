const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "MyFile.txt");
const fileData = fs.readFileSync(filePath, "utf-8"); 

const options = {
    hostname: "localhost",
    port: 3000,
    path: "/upload",
    method: "POST",
    headers: { 'Content-Type': 'text/plain' }
};

const request = http.request(options, response => 
{
    let body = '';

    response.on('data', chunk => { body += chunk.toString(); });

    response.on('end', () => {
        console.log("Статус ответа:", response.statusCode);
        console.log("Ответ сервера:", body);
    });
});

request.write(fileData);
request.end();
