const http = require("http");

function send(method, path, data) {

    const options = 
    {
        hostname: "localhost",
        port: 5000,
        path: path,
        method: method,
        headers: { "Content-Type": "application/json" }
    };

    const request = http.request(options, response => 
    {
        let body = "";

        response.on("data", chunk => { body += chunk.toString() });

        response.on("end", () => 
        {
            console.log("\n====== REQUEST RESULT ======");
            console.log("METHOD:", method);
            console.log("PATH:", path);
            console.log("STATUS:", response.statusCode);
            console.log("RAW BODY:", body);
            console.log("============================\n");
        });
    });

    request.on("error", err => 
    {
        console.log("ERROR:", err.message);
    });

    if (data)
        request.write(JSON.stringify(data));

    request.end();
}

//Все студенты
//send("GET", "/", null);

//Студент по ID
// send("GET", "/10", null);

//Добавить студента
// send("POST", "/", {id: 3, name: "Гулецкий П.О.", bday: "2000-12-02", specility: "ПИ" });

//Обновить студента
//send("PUT", "/", {id: 4, name: "Римша Н.И.", bday: "2007-05-08", specility: "Цифровой петух" });

//Удалить студента
//send("DELETE", "/3", null);

//Добавление бекапа
//send("POST", "/backup", null);

//Удалить бекап
//send("DELETE", "/backup/20251224", null);

//Получить все бекапы
//send("GET", "/backup", null);
