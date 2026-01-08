const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:4000');

let requestId = 0;
const pendingRequests = new Map();
const results = {};

ws.on('open', () =>
{
  console.log('Подключено к серверу');
  
  const innerCalls = [
    { id: 'square1', method: 'square', params: [3] },
    { id: 'square2', method: 'square', params: [5, 4] },
    { id: 'mul1', method: 'mul', params: [3, 5, 7, 9, 11, 13] },
    { id: 'fib1', method: 'fib', params: [7] },
    { id: 'mul2', method: 'mul', params: [2, 4, 6] }
  ];
  
  innerCalls.forEach((call) =>
  {
    requestId++;
    const request = {
      id: requestId,
      method: call.method,
      params: call.params
    };
    
    pendingRequests.set(requestId, call.id);
    console.log(`Вычисление ${call.id}: ${call.method}(${call.params.join(', ')})`);
    ws.send(JSON.stringify(request));
  });
});

ws.on('message', (message) =>
{
  try
  {
    const response = JSON.parse(message.toString());
    const callId = pendingRequests.get(response.id);
    
    if (response.error)
    {
      console.error(`Ошибка для ${callId}: ${response.error}`);
      pendingRequests.delete(response.id);
      return;
    }
    
    results[callId] = response.result;
    pendingRequests.delete(response.id);
    
    if (pendingRequests.size === 0 && Object.keys(results).length === 5)
    {
      const sumParams = [results.square1, results.square2, results.mul1];
      requestId++;
      const sumRequest = {
        id: requestId,
        method: 'sum',
        params: sumParams
      };
      
      pendingRequests.set(requestId, 'sumResult');
      console.log(`Вычисление sum(${sumParams.join(', ')})`);
      ws.send(JSON.stringify(sumRequest));
    }
    else if (results.sumResult !== undefined && pendingRequests.size === 0)
    {
      const fibValue = Array.isArray(results.fib1) ? results.fib1[results.fib1.length - 1] : results.fib1;
      const mulResult = fibValue * results.mul2;
      console.log(`fib(7) * mul(2,4,6) = ${fibValue} * ${results.mul2} = ${mulResult}`);
      
      const finalResult = results.sumResult + mulResult;
      console.log('\n=== ФИНАЛЬНЫЙ РЕЗУЛЬТАТ ===');
      console.log(`sum(square(3), square(5,4), mul(3,5,7,9,11,13)) + fib(7) * mul(2,4,6)`);
      console.log(`= ${results.sumResult} + ${mulResult}`);
      console.log(`= ${finalResult}`);
      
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
