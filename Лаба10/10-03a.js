const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:5000');

ws.on('open', () => 
{
    console.log("Подключено");
    ws.send("Hello");
});

ws.on('message', msg => console.log(msg.toString()));
