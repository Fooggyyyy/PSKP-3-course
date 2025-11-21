const http = require("http");

function factorial(n) {
  return n === 0 ? 1 : n * factorial(n - 1);
}

http.createServer((request, response) =>{
    const url = new URL(request.url, 'http://${req.headers.host}');
    const pathname = url.pathname;
    const params = url.searchParams;

    let k = params.get('k');
    if(pathname === '/fact')
    {
        const n = parseInt(k);
        let fact = factorial(n);
        let ResponseObject = {k , fact};
        
        response.writeHead(200, { 'Content-Type': 'text/json; charset=utf-8' });
        response.end(JSON.stringify(ResponseObject));
    }
    else 
    {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('404 — Страница не найдена');
    }

}).listen(5000, () => console.log('Сервер запущен: http://localhost:5000'))