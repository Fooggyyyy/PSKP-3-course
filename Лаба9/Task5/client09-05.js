const http = require("http");

const postData = `
<request id="28">
    <x value="1"/>
    <x value="2"/>
    <x value="3"/>
    <m value="a"/>
    <m value="b"/>
    <m value="c"/>
</request>`;

const options = {
    hostname: "localhost",
    port: 3000,
    path: "/xml",
    method: "POST",
    headers: { 'Content-Type': 'application/xml' }
};

const request = http.request(options, response => 
{
    let body = '';

    response.on('data', chunk => { body += chunk.toString(); });

    response.on('end', () => 
    {
        console.log("Статус ответа:", response.statusCode);
        console.log("Тело ответа:\n", body);
    });
});

request.write(postData);
request.end();
