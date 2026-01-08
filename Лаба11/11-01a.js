const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log('Подключено к серверу');
  
  const filePath = path.join(__dirname, 'check.txt');
  
  if (!fs.existsSync(filePath))
  {
    fs.writeFileSync(filePath, 'Это тестовый файл для отправки через WebSocket!\n Строка 2\n Строка 3');
    console.log('Создан тестовый файл:', filePath);
  }
  
  const fileName = path.basename(filePath);
  const fileData = fs.readFileSync(filePath);
  
  ws.send(fileName);
  
  ws.on('message', (message) =>
  {
    if (message.toString() === 'OK')
    {
      console.log('Начало отправки файла:', fileName);
      
      const chunkSize = 1024;
      let offset = 0;
      
      const sendChunk = () =>
      {
        if (offset < fileData.length)
        {
          const chunk = fileData.slice(offset, offset + chunkSize);
          ws.send(chunk);
          offset += chunkSize;
          setTimeout(sendChunk, 10);
        }
        else
        {
          ws.send('END');
          console.log('Файл отправлен');
        }
      };
      
      sendChunk();
    }
    else
    {
      console.log('Ответ сервера:', message.toString());
      ws.close();
    }
  });
});

ws.on('error', (error) =>
{
  console.error('Ошибка WebSocket:', error);
});
