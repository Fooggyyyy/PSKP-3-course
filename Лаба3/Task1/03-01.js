const http = require('http');
const readline = require('readline');

const STATES = ['norm', 'stop', 'test', 'idle'];
let currentState = 'norm';

const server = http.createServer((request, response) => {
    if (request.url === '/') 
    {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(`<html> <body> <div>${currentState}</div> </body> </html>`);
    } 
    else 
    {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('404 — Страница не найдена');
    }
}).listen(5000, () => { console.log('Сервер запущен: http://localhost:5000'); rl.setPrompt('(${currentState}) > '); rl.prompt();});

const rl = readline.createInterface({
  input: process.stdin, 
  output: process.stdout });

rl.on('line', (input) => {
    if (input.trim() === 'exit') 
    {
        console.log('Завершение работы приложения...');
        server.close(() => process.exit(0));
        return;
    }

    if (STATES.includes(input.trim())) 
    {
        currentState = input.trim();
        console.log(`Состояние переключено на: ${currentState}`);
    } 
    else 
        console.log(`Некорректный ввод: "${input.trim()}". Доступные состояния: ${STATES.join(', ')}`);

    rl.setPrompt(`(${currentState}) > `);
    rl.prompt();
});
