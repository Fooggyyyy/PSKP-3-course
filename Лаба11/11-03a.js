const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log('Подключено к серверу');
});

ws.on('message', (message) =>
{
  console.log('Получено сообщение от сервера:', message.toString());
});

ws.on('pong', () =>
{
  console.log('Получен pong от сервера');
});

ws.on('close', () =>
{
  console.log('Соединение закрыто');
});

ws.on('error', (error) =>
{
  console.error('Ошибка WebSocket:', error);
});

process.on('SIGINT', () =>
{
  console.log('\nЗакрытие соединения...');
  ws.close();
  process.exit(0);
});
