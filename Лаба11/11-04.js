const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

let messageNumber = 0;

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');

  ws.on('message', (message) =>
  {
    try
    {
      const data = JSON.parse(message.toString());
      
      if (data.client && data.timestamp)
      {
        messageNumber++;
        const response = {
          server: messageNumber,
          client: data.client,
          timestamp: data.timestamp
        };
        
        console.log(`Получено сообщение от клиента ${data.client}:`, data);
        console.log(`Отправка ответа:`, response);
        
        ws.send(JSON.stringify(response));
      }
      else
      {
        console.log('Некорректный формат сообщения:', data);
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
  });

  ws.on('error', (error) =>
  {
    console.error('Ошибка WebSocket:', error);
  });
});
