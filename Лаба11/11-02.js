const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const downloadDir = path.join(__dirname, 'download');
if (!fs.existsSync(downloadDir))
{
  fs.mkdirSync(downloadDir, { recursive: true });
  fs.writeFileSync(path.join(downloadDir, 'check2.txt'), 'Это тестовый файл для отправки клиенту!\nСтрока 2\nСтрока 3');
  console.log('Создана директория download с тестовым файлом');
}

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');
  
  ws.on('message', (message) =>
  {
    const fileName = message.toString();
    const filePath = path.join(downloadDir, fileName);
    
    if (fs.existsSync(filePath))
    {
      console.log(`Отправка файла: ${fileName}`);
      const fileData = fs.readFileSync(filePath);
      
      ws.send(fileName);
      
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
          console.log(`Файл ${fileName} отправлен`);
        }
      };
      
      sendChunk();
    }
    else
    {
      ws.send('ERROR: Файл не найден');
      console.log(`Файл не найден: ${fileName}`);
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
