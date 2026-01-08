const WebSocket = require('ws');

const clientName = process.argv[2] || 'Client1';

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log(`Клиент ${clientName} подключен к серверу`);
  
  const message = {
    client: clientName,
    timestamp: new Date().toISOString()
  };
  
  console.log('Отправка сообщения:', message);
  ws.send(JSON.stringify(message));
});

ws.on('message', (message) =>
{
  try
  {
    const data = JSON.parse(message.toString());
    console.log('Получен ответ от сервера:', data);
  }
  catch (error)
  {
    console.log('Получено сообщение от сервера:', message.toString());
  }
  
  setTimeout(() =>
  {
    ws.close();
  }, 1000);
});

ws.on('close', () =>
{
  console.log('Соединение закрыто');
});

ws.on('error', (error) =>
{
  console.error('Ошибка WebSocket:', error);
});
