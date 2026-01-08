const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:4000');

let requestId = 0;
const requests = [];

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
    
    requests[requestId] = call;
    console.log(`Отправка запроса: ${call.method}(${call.params.join(', ')})`);
    ws.send(JSON.stringify(request));
  });
});

ws.on('message', (message) =>
{
  try
  {
    const response = JSON.parse(message.toString());
    const request = requests[response.id];
    
    if (response.error)
    {
      console.log(`Ошибка для ${request.method}(${request.params.join(', ')}): ${response.error}`);
    }
    else
    {
      console.log(`Результат ${request.method}(${request.params.join(', ')}):`, response.result);
    }
    
    if (Object.keys(requests).length === Object.keys(requests).filter(id => requests[id] === null).length + 1)
    {
      ws.close();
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
