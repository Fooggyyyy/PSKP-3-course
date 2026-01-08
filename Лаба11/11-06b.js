const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log('Клиент подключен к серверу');
  ws.send(JSON.stringify({ type: 'subscribe', event: 'B' }));
});

ws.on('message', (message) =>
{
  try
  {
    const data = JSON.parse(message.toString());
    
    if (data.type === 'subscribed')
    {
      console.log(`Подписка на событие ${data.event} подтверждена`);
    }
    else if (data.type === 'event' && data.event === 'B')
    {
      console.log(`[СОБЫТИЕ B] Получено событие B в ${data.timestamp}`);
    }
  }
  catch (error)
  {
    console.log('Получено сообщение:', message.toString());
  }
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
