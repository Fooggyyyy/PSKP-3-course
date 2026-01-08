const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');

  ws.on('message', (message) =>
  {
    try
    {
      const data = JSON.parse(message.toString());
      
      if (data.type === 'notification' && (data.notification === 'A' || data.notification === 'B' || data.notification === 'C'))
      {
        console.log(`[УВЕДОМЛЕНИЕ ${data.notification}] Получено уведомление от клиента в ${data.timestamp || new Date().toISOString()}`);
      }
      else
      {
        console.log('Получено некорректное уведомление:', data);
      }
    }
    catch (error)
    {
      console.log('Получено сообщение:', message.toString());
    }
  });

  ws.on('close', () =>
  {
    console.log('Клиент отключен');
  });

  ws.on('error', (error) =>
  {
    console.error('Ошибка WebSocket:', error);
  });
});
