var http = require('http');
var fs = require('fs');

http.createServer(function(request, response)
{
    const fname = './crocodile.png';
    let jpg = null;

    if(request.url == "/png")
    {
        fs.stat(fname, (err, stat) => 
        {
            if(err) {console.log('error:', err);}

            else {
                jpg = fs.readFileSync(fname);
                response.writeHead(200,{'Content-Type': 'image/jpeg', 'content-length':stat.size});
                response.end(jpg, 'binary');
            }
        })
    }
    else
    {
        response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        response.end('<h1>Default</h1>');
    }

}).listen(5000, "127.0.0.1", () => console.log('Server running at http://localhost:5000/'));


