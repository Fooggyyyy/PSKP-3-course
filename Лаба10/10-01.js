const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const httpServer = http.createServer((request, response) => 
{
    if (request.method === 'GET' && request.url === '/start') 
    {
        const file = fs.readFileSync(path.join(__dirname, 'index.html'));
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(file);
    } 
    else 
    {
        response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8'});
        response.end('Ошибка');
    }
});

httpServer.listen(3000, () => console.log("Http сервер работает"));

let lastClientNumber = 0;
let serverMsgCounter = 1;

const wsServer = new WebSocket.Server({ port: 4000, host: "localhost" });
console.log('WebSocker сервер работает');

wsServer.on('connection', ws => 
{
    console.log('Клиент подключен ');

    ws.on('message', message => 
    {
        console.log(`Сообщение: ${message}`);
        const parsed = message.toString().match(/(\d+)$/);
        if (parsed) lastClientNumber = Number(parsed[1]);
    });

    const interval = setInterval(() => { ws.send(`10-01-server: ${lastClientNumber}->${serverMsgCounter++}`); }, 5000);

    ws.on('close', () => 
    {
        clearInterval(interval);
        console.log('Клиент отключен');
    });
});


