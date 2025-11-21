const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
let mp = require('multiparty');

let keepAliveTimeout = 5000; 

const parseBody = (request, callback) => 
{
    let body = '';
    request.on('data', chunk => body += chunk);
    request.on('end', () => callback(body));
};

const server = http.createServer((request, response) => {
    const parsedUrl = url.parse(request.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    // 01 
    if (pathname === '/connection') 
    {
        if (query.set) 
        {
            keepAliveTimeout = parseInt(query.set);
            server.keepAliveTimeout = keepAliveTimeout;
            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end(`new KeepAliveTimeout = ${keepAliveTimeout}`);
        } 
        else 
        {
            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end(`KeepAliveTimeout = ${keepAliveTimeout}`);
        }
    }

    // 02 
    else if (pathname === '/headers') 
    {
        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.setHeader('Prokhar-Huletski', 'Hello');

        const responseHeaders = {};
        for (const name of response.getHeaderNames()) 
            responseHeaders[name] = response.getHeader(name);

        response.writeHead(200);
        response.end(JSON.stringify({
            requestHeaders: request.headers,
            responseHeaders: responseHeaders
        }, null, 2));
    }


    // 03 
    // http://localhost:5000/parameter?x=5&&y=10
    else if (pathname === '/parameter' && query.x && query.y) 
    {
        const x = parseFloat(query.x);
        const y = parseFloat(query.y);
        if (!isNaN(x) && !isNaN(y)) 
        {
            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end(`Сумма=${x+y}, Разность=${x-y}, Произведение=${x*y}, Частное=${x/y}`);
        } 
        else 
        {
            response.writeHead(400, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end('Ошибка: x и y должны быть числами');
        }
    }

    // 04 
    // http://localhost:5000/parameter/5/10
    else if (pathname.startsWith('/parameter/')) 
    {
        const parts = pathname.split('/').filter(Boolean);
        if (parts.length === 3) 
        {
            const x = parseFloat(parts[1]);
            const y = parseFloat(parts[2]);
            if (!isNaN(x) && !isNaN(y)) 
            {
                response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
                response.end(`Сумма=${x+y}, Разность=${x-y}, Произведение=${x*y}, Частное=${x/y}`);
            } 
            else 
            {
                response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
                response.end(`URI: ${pathname}`);
            }
        }
    }

    // 05 
    else if (pathname === '/close') 
    {
        response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end('Сервер будет закрыт через 10 секунд');
        setTimeout(() =>{ 
            console.log('Сервер закрыт');
            process.exit(0); 
            server.close();
        }, 10000);   
    }

    // 06
    else if (pathname === '/socket') 
    {
        const socket = request.socket;
        response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end(`Client: ${socket.remoteAddress}:${socket.remotePort}\n
        Server: ${socket.localAddress}:${socket.localPort}`);
    }

    // 07 
    else if (pathname === '/req-data') 
    {
        response.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'});
        let buf='';
        request.on('data', (data)=>{response.write(`req.on(data) =  ${data.length}\n`); buf+=data;})
        request.on('end',()=>response.end(`req.on(end) = ${buf.length}`));
    }

    // 08 
    // http://localhost:5000/resp-status?code=205&mess=hello
    else if (pathname === '/resp-status') 
    {
        const code = query.code || 200;
        const mess = query.mess || 'OK';
        response.statusCode=code;
        response.statusMessage=mess;
        response.writeHead(response.statusCode,response.statusMessage, {'Content-Type':'text/plain; charset=utf-8'});
        response.end(`${response.statusCode}: ${response.statusMessage}`);
    }

    // 09 
    else if (pathname === '/formparameter' && request.method === 'POST') 
    {
        parseBody(request, body => {
            response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
            response.end(`Полученные параметры:\n${body}`);});
    }

    //  10

    //{
    //"__comment": "Ответ.Лабораторная работа 8/10",
    //"x": 4,
    //"y": 2,
    //"s": "Hello",
    //"m": ["a", "b", "c"],
    //"o":{"surname":"Гулецкий", "name":"Прохор"}
    //}
    else if (pathname === '/json' && request.method === 'POST') 
    {
        parseBody(request, body => 
        {
            try 
            {
                const data = JSON.parse(body);
                const result  = 
                {
                    "__comment": "Ответ.Лабораторная работа 8/10",
                    "x_plus_y": data.x + data.y,
                    "Concatination_s_o": `${data.s}: ${data.o.surname}, ${data.o.name}`,
                    "Length_m": data.m.length
                };
                response.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
                response.end(JSON.stringify(result , null, 2));
            } 
            catch (e) 
            {
                console.error('JSON parse error:', e.message);
                response.writeHead(400, {'Content-Type': 'text/plain; charset=utf-8'});
                response.end('Ошибка парсинга JSON');
            }
        });
    }

    //  11 

    //<request id="28">
    //    <x value="1">
    //    <x value="2">
    //   <x value="3">
    //    <m value="a">
    //    <m value="b">
    //    <m value="c">
    //</request>
    else if (pathname === '/xml' && request.method === 'POST') 
    {
        parseBody(request, body => 
        {
            const idMatch = body.match(/<request\s+id="(\d+)"\s*>/);
            const requestId = idMatch ? idMatch[1] : '0';
            const xMatches = [...body.matchAll(/<x value="(\d+)"/g)];
            const mMatches = [...body.matchAll(/<m value="([^"]+)"/g)];
            const sumX = xMatches.reduce((acc, m) => acc + parseInt(m[1]), 0);
            const concatM = mMatches.map(m => m[1]).join('');
            const responseXML = `<response id="33" request="${requestId}"><sum element="x" result="${sumX}"/><concat element="m" result="${concatM}"/></response>`;
            response.writeHead(200, {'Content-Type': 'application/xml; charset=utf-8'});
            response.end(responseXML);
        });
    }

    //  12 
    else if (pathname === '/files' && request.method === 'GET') 
    {
        fs.readdir('./static', (err, files) => 
        {
            if (err) 
            {
                response.writeHead(500);
                response.end('Ошибка чтения директории');
                return;
            }
            response.writeHead(200, 
            {
                'Content-Type': 'application/json; charset=utf-8',
                'X-static-files-count': files.length
            });
            response.end(JSON.stringify(files, null, 2));
        });
    }

    // 13 
    else if (pathname.startsWith('/files/')) 
    {
        const filename = decodeURIComponent(pathname.split('/')[2]);
        const filePath = path.join(__dirname, 'static', filename);
        fs.readFile(filePath, (err, data) => 
        {
            if (err) 
            {
                response.writeHead(404);
                response.end('Файл не найден');
                return;
            }
            response.writeHead(200);
            response.end(data);
        });
    }

    // 14
    else if (pathname === '/upload') 
    {
        if (request.method === 'GET')
        {
            response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
            response.end(`<form method="POST" enctype="multipart/form-data">
                        <input type="file" name="file"/><br/>
                        <input type="submit" value="Upload"/>
                    </form>`);
        } 
        else if (request.method === 'POST') 
        {
            const form = new mp.Form({ uploadDir: './static' });

            form.on("file", (name, file) => 
            {
                const originalPath = path.join('./static', file.originalFilename);

                fs.rename(file.path, originalPath, (err) =>
                { 
                    if (err) console.error("Ошибка сохранения файла:", err);
                    else console.log(`Файл сохранён как: ${file.originalFilename}`);
                });
            });

            form.on("error", (err) => 
            {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Ошибка при загрузке файла");
            });

            form.on("close", () => 
            {
                response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("Файл успешно загружен!");
            });

            form.parse(request);
        }
    }

    else 
    {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end('Маршрут не найден');
    }
});

server.listen(5000);
