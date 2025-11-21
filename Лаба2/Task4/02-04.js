var http = require("http");
var fs = require("fs");

http.createServer(function(request, response)
{
    const fname = './xmlhttprequest.html';
    let date = null;
    
    if(request.url === "/xmlhttprequest")
    {
        fs.stat(fname, (err, stat)=> {
                if(err) {console.log('error:', err);}
                else {
                    date = fs.readFileSync(fname);
                    response.writeHead(200,{'Content-Type': 'text/html; charset=utf-8'});
                    response.end(date);
                }
            });
    }
    else if(request.url === "/api/name")
    {
        response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
        response.end('Гулецкий Прохор Олегович');
    }
    else
    {
        response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        response.end('<h1>Default</h1>');
    }
}).listen(5000, "127.0.0.1", () => console.log('Server running at http://localhost:5000/'));