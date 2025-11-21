//"__comment": "Ответ.Лабораторная работа 8/10",
//"x_plus_y": data.x + data.y,
//"Concatination_s_o": `${data.s}: ${data.o.surname}, ${data.o.name}`,
//"Length_m": data.m.length

const http = require("http");


const server = http.createServer((request, response) => {
    if(request.method === "POST" && request.url === "/json")
    {
        let body = '';

        request.on('data', chunk => {body += chunk});

        request.on('end', () => 
        {
            const data = JSON.parse(body); 

            const myResponse = 
            {
                "__comment": data.__comment,
                "x_plus_y": data.x + data.y,
                "Concatination_s_o": `${data.s}: ${data.o.surname}, ${data.o.name}`,
                "Length_m": data.m.length
            };

            response.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
            response.end(JSON.stringify(myResponse)); 
        });
    }
    else
    {
        response.writeHead(404, {'content-type' : 'text/plain; charset=utf-8;'})
        response.end("Not Found");
    }
})

server.listen(3000);