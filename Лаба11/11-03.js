const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

let messageCounter = 0;
const clients = new Set();

setInterval(() =>
{
  messageCounter++;
  const message = `11-03-server: ${messageCounter}`;
  console.log(`Отправка сообщения: ${message}`);
  
  clients.forEach((ws) =>
  {
    if (ws.isAlive)
    {
      ws.send(message);
    }
  });
}, 15000);

setInterval(() =>
{
  const activeConnections = Array.from(clients).filter(ws => ws.isAlive).length;
  console.log(`Количество работоспособных соединений: ${activeConnections}`);
  
  clients.forEach((ws) =>
  {
    if (ws.isAlive === false)
    {
      ws.terminate();
      clients.delete(ws);
      return;
    }
    
    ws.isAlive = false;
    ws.ping();
  });
}, 5000);

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');
  clients.add(ws);
  ws.isAlive = true;
  
  ws.on('pong', () =>
  {
    ws.isAlive = true;
  });

  ws.on('close', () =>
  {
    console.log('Клиент отключен');
    clients.delete(ws);
  });

  ws.on('error', (error) =>
  {
    console.error('Ошибка WebSocket:', error);
    clients.delete(ws);
  });
});
