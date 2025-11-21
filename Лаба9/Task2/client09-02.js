const http = require("http");
const { hostname } = require("os");

const x = 5, y = 7;
const path = `/data?x=${x}&y=${y}`;

const options =
{
    hostname: "localhost",
    port: 3000,
    path,
    method: "GET"
}

const request = http.request(options, response => {
    let body = '';

    response.on('data', chunk => {body += chunk.toString(); })

    response.on('end', () => {
        console.log('Статус ответа: ', response.statusCode);
        console.log('Тело ответа: ', body);
    })
    
});

request.end();