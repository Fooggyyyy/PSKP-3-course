const WebSocket = require('ws');
const readline = require('readline');

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log('Клиент подключен к серверу');
  console.log('Введите A, B или C для отправки соответствующего уведомления');
});

ws.on('message', (message) =>
{
  console.log('Получено сообщение от сервера:', message.toString());
});

ws.on('close', () =>
{
  console.log('Соединение закрыто');
  process.exit(0);
});

ws.on('error', (error) =>
{
  console.error('Ошибка WebSocket:', error);
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (input) =>
{
  const notification = input.trim().toUpperCase();
  
  if (notification === 'A' || notification === 'B' || notification === 'C')
  {
    const message = JSON.stringify({
      type: 'notification',
      notification: notification,
      timestamp: new Date().toISOString()
    });
    
    ws.send(message);
    console.log(`Отправлено уведомление ${notification}`);
  }
  else
  {
    console.log('Введите A, B или C');
  }
});

process.on('SIGINT', () =>
{
  console.log('\nЗакрытие соединения...');
  rl.close();
  ws.close();
  process.exit(0);
});
