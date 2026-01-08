const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

const methods = {
  square: (params) =>
  {
    if (params.length === 1)
    {
      const r = params[0];
      return Math.PI * r * r;
    }
    else if (params.length === 2)
    {
      const [a, b] = params;
      return a * b;
    }
    else
    {
      throw new Error('Метод square принимает 1 или 2 параметра');
    }
  },
  
  sum: (params) =>
  {
    return params.reduce((acc, val) => acc + val, 0);
  },
  
  mul: (params) =>
  {
    return params.reduce((acc, val) => acc * val, 1);
  },
  
  fib: (params) =>
  {
    const n = params[0];
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    const result = [0, 1];
    for (let i = 2; i < n; i++)
    {
      result.push(result[i - 1] + result[i - 2]);
    }
    return result;
  },
  
  fact: (params) =>
  {
    const n = params[0];
    if (n < 0) throw new Error('Факториал определен только для неотрицательных чисел');
    if (n === 0 || n === 1) return 1;
    
    let result = 1;
    for (let i = 2; i <= n; i++)
    {
      result *= i;
    }
    return result;
  }
};

const publicMethods = ['square', 'sum', 'mul'];
const protectedMethods = ['fib', 'fact'];

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');

  ws.on('message', (message) =>
  {
    try
    {
      const request = JSON.parse(message.toString());
      
      if (request.method && request.params)
      {
        const { method, params } = request;
        
        if (!methods[method])
        {
          ws.send(JSON.stringify({
            id: request.id,
            error: `Метод ${method} не найден`
          }));
          return;
        }
        
        try
        {
          const result = methods[method](params);
          ws.send(JSON.stringify({
            id: request.id,
            result: result
          }));
        }
        catch (error)
        {
          ws.send(JSON.stringify({
            id: request.id,
            error: error.message
          }));
        }
      }
      else
      {
        ws.send(JSON.stringify({
          id: request.id,
          error: 'Некорректный формат запроса'
        }));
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
