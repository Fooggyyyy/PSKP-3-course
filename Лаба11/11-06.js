const WebSocket = require('ws');
const readline = require('readline');

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');
console.log('Введите A, B или C для генерации соответствующего события');

const clients = new Set();
const subscribers = {
  A: new Set(),
  B: new Set(),
  C: new Set()
};

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');
  clients.add(ws);

  ws.on('message', (message) =>
  {
    try
    {
      const data = JSON.parse(message.toString());
      
      if (data.type === 'subscribe' && data.event)
      {
        if (subscribers[data.event])
        {
          subscribers[data.event].add(ws);
          console.log(`Клиент подписался на событие ${data.event}`);
          ws.send(JSON.stringify({ type: 'subscribed', event: data.event }));
        }
      }
    }
    catch (error)
    {
      console.error('Ошибка при обработке сообщения:', error.message);
    }
  });

  ws.on('close', () =>
  {
    console.log('Клиент отключен');
    clients.delete(ws);
    Object.keys(subscribers).forEach(event =>
    {
      subscribers[event].delete(ws);
    });
  });

  ws.on('error', (error) =>
  {
    console.error('Ошибка WebSocket:', error);
    clients.delete(ws);
  });
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (input) =>
{
  const event = input.trim().toUpperCase();
  
  if (event === 'A' || event === 'B' || event === 'C')
  {
    console.log(`Генерация события ${event}`);
    
    const message = JSON.stringify({
      type: 'event',
      event: event,
      timestamp: new Date().toISOString()
    });
    
    subscribers[event].forEach((ws) =>
    {
      if (ws.readyState === WebSocket.OPEN)
      {
        ws.send(message);
      }
    });
    
    console.log(`Событие ${event} отправлено ${subscribers[event].size} подписчикам`);
  }
  else
  {
    console.log('Введите A, B или C');
  }
});
