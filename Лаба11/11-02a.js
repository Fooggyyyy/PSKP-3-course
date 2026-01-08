const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () =>
{
  console.log('Подключено к серверу');
  
  const fileName = process.argv[2] || 'check2.txt';
  console.log(`Запрос файла: ${fileName}`);
  ws.send(fileName);
});

let fileName = null;
let fileData = Buffer.alloc(0);
let isReceivingFile = false;

ws.on('message', (message) =>
{
  if (message.toString() === 'ERROR: Файл не найден')
  {
    console.error('Ошибка:', message.toString());
    ws.close();
    return;
  }
  
  if (!isReceivingFile)
  {
    fileName = message.toString();
    isReceivingFile = true;
    console.log(`Начало приема файла: ${fileName}`);
    fileData = Buffer.alloc(0);
  }
  else if (message.toString() === 'END')
  {
    const filePath = path.join(__dirname, fileName);
    fs.writeFileSync(filePath, fileData);
    console.log(`Файл сохранен: ${filePath}`);
    console.log('Содержимое файла:');
    console.log(fileData.toString());
    ws.close();
  }
  else
  {
    fileData = Buffer.concat([fileData, message]);
  }
});

ws.on('error', (error) =>
{
  console.error('Ошибка WebSocket:', error);
});
