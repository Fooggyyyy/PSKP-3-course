const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:4000');

let requestId = 0;
const requests = new Map();

ws.on('open', () =>
{
  console.log('Подключено к серверу');
  
  const calls = [
    { method: 'square', params: [3] },
    { method: 'square', params: [5, 4] },
    { method: 'sum', params: [2] },
    { method: 'sum', params: [2, 4, 6, 8, 10] },
    { method: 'mul', params: [3] },
    { method: 'mul', params: [3, 5, 7, 9, 11, 13] },
    { method: 'fib', params: [1] },
    { method: 'fib', params: [2] },
    { method: 'fib', params: [7] },
    { method: 'fact', params: [0] },
    { method: 'fact', params: [5] },
    { method: 'fact', params: [10] }
  ];
  
  calls.forEach((call) =>
  {
    requestId++;
    const request = {
      id: requestId,
      method: call.method,
      params: call.params
    };
    
    requests.set(requestId, call);
    console.log(`[Параллельно] Отправка запроса: ${call.method}(${call.params.join(', ')})`);
    ws.send(JSON.stringify(request));
  });
});

ws.on('message', (message) =>
{
  try
  {
    const response = JSON.parse(message.toString());
    const request = requests.get(response.id);
    
    if (response.error)
    {
      console.log(`[Параллельно] Ошибка для ${request.method}(${request.params.join(', ')}): ${response.error}`);
    }
    else
    {
      console.log(`[Параллельно] Результат ${request.method}(${request.params.join(', ')}):`, response.result);
    }
    
    requests.delete(response.id);
    
    if (requests.size === 0)
    {
      setTimeout(() =>
      {
        ws.close();
      }, 100);
    }
  }
  catch (error)
  {
    console.error('Ошибка при обработке ответа:', error.message);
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
