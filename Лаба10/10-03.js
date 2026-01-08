const WebSocket = require('ws');

const wsServer = new WebSocket.Server({ port: 5000 });
console.log("Broadcast сервер запущен");

wsServer.on('connection', ws =>
{
    console.log("Клиент подключился");

    ws.on('message', msg => 
    {
        console.log("Сообщение:", msg.toString());


        wsServer.clients.forEach(client => 
        {
            if (client.readyState === WebSocket.OPEN) 
                client.send("Broadcast: " + msg);
        });
    });
});
