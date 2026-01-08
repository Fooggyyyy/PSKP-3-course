const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, 'upload');
if (!fs.existsSync(uploadDir))
{
  fs.mkdirSync(uploadDir, { recursive: true });
}

const wss = new WebSocket.Server({ port: 4000 });

console.log('WS-сервер запущен на порту 4000');

wss.on('connection', (ws) =>
{
  console.log('Клиент подключен');
  
  let fileName = null;
  let fileData = Buffer.alloc(0);
  let isReceivingFile = false;

  ws.on('message', (message) =>
  {
    if (!isReceivingFile)
    {
      fileName = message.toString();
      isReceivingFile = true;
      console.log(`Начало приема файла: ${fileName}`);
      fileData = Buffer.alloc(0);
      ws.send('OK');
    }
    else
    {
      if (message.toString() === 'END')
      {
        const filePath = path.join(uploadDir, fileName);
        fs.writeFileSync(filePath, fileData);
        console.log(`Файл сохранен: ${filePath}`);
        ws.send('Файл успешно получен и сохранен');
        isReceivingFile = false;
        fileName = null;
        fileData = Buffer.alloc(0);
      }
      else
      {
        fileData = Buffer.concat([fileData, message]);
      }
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
