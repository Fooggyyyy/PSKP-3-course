var http = require('http');
var url = require('url');
var fs = require('fs');
var EventEmitter = require('events');
var DB  = require('./DB');
var commands  = require('./commands');

var statsData = 
{
    start: Date.now(),
    end: null,
    requests: 0,
    commits: 0
};

var dbEmitter = new EventEmitter();

dbEmitter.on('GET', async function(request, response) 
{
    try 
    {
        const result = await DB.select();
        response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        response.end(JSON.stringify(result));
    } 
    catch (err) 
    {
        response.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'});
        response.end("Ошибка при получении данных");
    }
});

dbEmitter.on('POST', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => {
        try 
        {
            let r = JSON.parse(body);
            if (!r.id || !r.name || !r.bday) 
            {
                response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
                return response.end("Неверные данные");
            }
            const result = await DB.insert({
                id: r.id,
                name: r.name,
                bday: new Date(r.bday)
            });
            response.writeHead(201, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

dbEmitter.on('PUT', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => {
        try 
        {
            let r = JSON.parse(body);
            if (!r.id || !r.name || !r.bday) 
            {
                response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
                return response.end("Неверные данные");
            }
            const result = await DB.update(r.id, 
            {
                name: r.name,
                bday: new Date(r.bday)
            });
            response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

dbEmitter.on('DELETE', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => {
        try 
        {
            let r = JSON.parse(body);
            if (!r.id) 
            {
                response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
                return response.end("Не указан id");
            }
            const result = await DB.delete(r.id);
            response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

dbEmitter.on('COMMIT', async function(request, response) 
{
    try 
    {
        const data = await DB.commit();
        statsData.commits++;
        response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        response.end(JSON.stringify(data));
    } 
    catch(err) 
    {
        response.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'});
        response.end("Данные не удалось сохранить");
    }
});

dbEmitter.on('STATS', function(request, response) 
{
    response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    response.end(JSON.stringify(statsData));
});

const server = http.createServer(function(request, response) 
{
    if (commands.isStatsActive()) commands.incrementRequest();
    const parsedUrl = url.parse(request.url, true);
    const path = parsedUrl.pathname;

    if (path === '/') 
    {
        let html = fs.readFileSync('./index.html');
        response.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
        response.end(html);
    } 
    else if (path === '/api/db') 
        dbEmitter.emit(request.method, request, response);
    else if (path === '/commit') 
        dbEmitter.emit('COMMIT', request, response);
    else if (path === '/api/ss') 
        dbEmitter.emit('STATS', request, response);
    else 
    {
        response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
        response.end('Не найдено');
    }
}).listen(5000);

commands.initCommands(server, DB, statsData);
console.log("Сервер запущен: http://localhost:5000/");
