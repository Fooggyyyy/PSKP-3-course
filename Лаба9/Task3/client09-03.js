const http = require("http");

let PostData = JSON.stringify({x : 3, y: 4, s: 5});

let options =
{
    hostname: "localhost",
    port: 3000,
    path: "/post",
    method: "POST",
    headers: {'Content-Type': 'application/json'}
}

let request = http.request(options, response => {
    let body = '';

    response.on('data', chunk => {body += chunk.toString(); })

    response.on('end', () => {
        console.log('Статус ответа: ', response.statusCode);
        
        const parsed = JSON.parse(body);
        
        console.log('Тело ответа:', parsed);

    })
})

request.write(PostData);
request.end();