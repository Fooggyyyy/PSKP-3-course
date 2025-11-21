const http = require("http");

function factorialAsync(n, callback) 
{
  function compute(n, acc)
  {
    if (n === 0) 
      callback(acc);
    else 
      process.nextTick(() => compute(n - 1, acc * n));
    
  }
  compute(n, 1);
}

http.createServer((request, response) =>{
    const url = new URL(request.url, 'http://${req.headers.host}');
    const pathname = url.pathname;
    const params = url.searchParams;

    let k = params.get('k');
    if (pathname === "/html") 
    {
        response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        response.end(`
        <html>
            <body>
            <div id="out"></div>
            <script>
                const out = document.getElementById('out');
                const start = Date.now(); 

                async function run() {
                for (let k = 1; k <= 20; k++) {
                    const response = await fetch('/fact?k=' + k);
                    const data = await response.json();
                    const t = Date.now() - start; 
                    out.innerHTML += \`\${t} - \${data.k} / \${data.fact}<br>\`;
                }
                }
                run();
            </script>
            </body>
        </html>
        `);
         return;
    }
    if (pathname === '/fact') 
    {
      const k = parseInt(params.get('k'));
      factorialAsync(k, (fact) => 
      {
        response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({ k, fact }));
      });
    } 
    else 
    {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('404 — Страница не найдена');
    }

}).listen(5000, () => console.log('Сервер запущен: http://localhost:5000'))