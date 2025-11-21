var http = require('http');
var url = require('url');
var fs = require('fs');
var EventEmitter = require('events');
var DB = require('./DB'); 

var db = new EventEmitter();
 
db.on('GET', async function(request, response) 
{
    try 
    {
        const result = await DB.select();
        response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        response.end(JSON.stringify(result, null, 2));
    } 
    catch (err) 
    {
        response.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'});
        response.end(err.toString());
    }
});

db.on('POST', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => 
    {
        try 
        {
            let r = JSON.parse(body);
            const result = await DB.insert({
                id: r.id,
                name: r.name,
                bday: new Date(r.bday)
            });
            response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result, null, 2));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

db.on('PUT', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => 
    {
        try 
        {
            let r = JSON.parse(body);
            const result = await DB.update(r.id, 
            {
                name: r.name,
                bday: new Date(r.bday)
            });
            response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result, null, 2));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

db.on('DELETE', function(request, response) 
{
    let body = '';
    request.on('data', chunk => { body += chunk; });
    request.on('end', async () => 
    {
        try 
        {
            let r = JSON.parse(body);
            const result = await DB.delete(r.id);
            response.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
            response.end(JSON.stringify(result, null, 2));
        } 
        catch(err) 
        {
            response.writeHead(400, {'Content-Type':'text/plain; charset=utf-8'});
            response.end(err.toString());
        }
    });
});

http.createServer(function(request,response) 
{
    var path = url.parse(request.url).pathname;

    if(path === '/') 
    {
        let html = fs.readFileSync('./index.html');
        response.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
        response.end(html);
    } 
    else if(path === '/api/db') 
        db.emit(request.method, request, response);
    else 
    {
        response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
        response.end('Не найдеено');
    }
}).listen(5000);

console.log("Сервер запущен: http://localhost:5000/");

//{
//  "id": 3,
//  "name": "Кирилл",
//  "bday": "2008-05-15"
//}
