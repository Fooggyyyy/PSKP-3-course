const http = require("http");

const PostData = 
{
    "__comment": "Ответ.Лабораторная работа 9/10",
   "x": 4, 
   "y": 2,
   "s": "Hello",
   "m": ["a", "b", "c"],
   "o":{"surname":"Гулецкий", "name":"Прохор"}
};

const options = 
{
    hostname: "localhost",
    port: 3000,
    path: "/json",
    method: "POST",
    headers: {'Content-Type': 'application/json'}
}

const request = http.request(options, response => {
    let body = '';

    response.on('data', chunk => { body += chunk.toString()});

    response.on('end', () => {
        let parsed = JSON.parse(body);

        console.log("Статус ответа: ", response.statusCode);
        console.log("Тело ответа: ", parsed);
    })
});

request.write(JSON.stringify(PostData));
request.end();