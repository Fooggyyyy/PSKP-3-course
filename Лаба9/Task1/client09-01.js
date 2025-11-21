const http = require("http");

const options =
{
    hostname: 'localhost',
    port: 3000,
    path: '/data',
    method: 'GET'
}

const request = http.request(options, response => {
    let body = '';
    let ip = response.socket.remoteAddress;
    
    response.on('data', chunk => { body += chunk.toString(); })

    response.on('end', () => {
        console.log('Статус ответа: ', response.statusCode);
        console.log('Сообщение к статусу ответа: ', response.statusMessage);
        console.log('IP-сервера: ', ip);
        console.log('Данные с сервера: ', body);
    });
});

request.end();