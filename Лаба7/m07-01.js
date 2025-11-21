const fs = require('fs');
const path = require('path');

const mimeTypes = 
{
    html: 'text/html',
    css: 'text/css',
    js: 'text/javascript',
    png: 'image/png',
    docx: 'application/msword',
    json: 'application/json',
    xml: 'application/xml',
    mp4: 'video/mp4'
};

function serveStatic(rootDir) 
{
    return (req, res) => 
    {
        if (req.method !== 'GET') 
        {
            res.writeHead(405, {'Content-Type': 'text/plain'});
            res.end('Method Not Allowed');
            return;
        }

        const filePath = path.join(rootDir, req.url); 
        const ext = path.extname(filePath).slice(1); 

        if (!mimeTypes[ext])
        {
            res.writeHead(404, {'Content-Type': 'text/plain'});
            res.end('File type not supported');
            return;
        }

        fs.readFile(filePath, (err, data) => 
        {
            if (err) 
            {
                res.writeHead(404, {'Content-Type': 'text/plain'});
                res.end('File not found');
            } 
            else 
            {
                res.writeHead(200, {'Content-Type': mimeTypes[ext]});
                res.end(data);
            }
        });
    };
}

module.exports = serveStatic;
