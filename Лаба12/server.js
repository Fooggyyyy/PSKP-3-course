const http = require("http");
const fs = require("fs");
const path = require("path");

const FILE = "./StudentsList.json";
const BACKUP_DIR = "./backup";
function readData(response) 
{
    try 
    {
        return JSON.parse(fs.readFileSync(FILE, "utf8"));
    }
    catch (err) 
    {
        sendError(response, 500, 1, "Ошибка чтения файла");
        return null;
    }
}


function writeData(response, data) 
{ 
    try
    {
        fs.writeFileSync(FILE, JSON.stringify(data, null, 2)); 
        return true;
    }
    catch
    {
        sendError(response, 500, 2, "Ошибка записи в файл");
        return false;
    }
    
}

function sendError(response, code, errorID,  ErrMes)
{
    response.writeHead(code, {'Content-type' : 'application/json'})
    let ErrorMessage =
    {
        error: errorID,
        message: ErrMes
    };
    response.end(JSON.stringify(ErrorMessage));

}

function send(response, code, obj) 
{
    response.writeHead(code, { "Content-Type": "application/json" });
    response.end(JSON.stringify(obj));
}

function formatDate() 
{
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}${mm}${dd}`;
}


const server = http.createServer( (request, response ) => 
{
    if(request.method === "GET" && request.url === "/")
    {
        let data = readData(response);
        if (!data) return; 

        return send(response, 200, data);
    }
    else if(request.method === "GET" && /^\/\d+$/.test(request.url))
    {
        let data = readData(response);
        if (!data) return;

        let id = Number((request.url).slice(1));

        let student = data.find(x => x.id === id);
        if(!student)
            return sendError(response, 404, 3, "студент с таким id не найден");

        return send(response, 200, student);
    }
    else if(request.method === "POST" && request.url === "/")
    {
        let body = '';

        request.on('data', (chunk) => body += chunk);

        request.on('end', () => {
            let data = readData(response);
            if(!data) return;

            let student = JSON.parse(body);
            if(data.find(x => x.id === student.id))
                return sendError(response, 400, 4, "студент с таким id уже есть");
            
            data.push(student);

            if(!writeData(response, data)) return;

            return send(response, 200, student);
        });
    }
    else if(request.method === "PUT" && request.url === "/")
    {
        let body = '';

        request.on('data', (chunk) => body += chunk);

        request.on('end', () => {
            let data = readData(response);
            if(!data) return;

            let student = JSON.parse(body);
            let index = data.findIndex(x => x.id === student.id);

            if (index === -1)
                return sendError(response, 404, 3, "студент с таким id не найден");

            data[index] = student; 

            if (!writeData(response, data)) return;

            return send(response, 200, student);
        });
    }
    else if(request.method === "DELETE" && /^\/\d+$/.test(request.url))
    {
        let data = readData(response);
        if (!data) return;

        let id = Number((request.url).slice(1));
        let index = data.findIndex(s => s.id === id);

        if (index === -1)
            return sendError(response, 404, 3, "студент с таким id не найден");

        let deleted = data[index];
        data.splice(index, 1);

        if (!writeData(response, data)) return;

        return send(response, 200, deleted);
    }
    else if (request.method === "POST" && request.url === "/backup") 
    {
        let timestamp = formatDate();
        let filename = `${timestamp}_StudentList.json`;
        let pathBackup = path.join(BACKUP_DIR, filename);

        setTimeout(() => {
            fs.copyFileSync(FILE, pathBackup);
            send(response, 200, { backup: filename });
        }, 2000);

        return;
    }
    else if (request.method === "DELETE" && /^\/backup\/\d{8}$/.test(request.url)) 
    {
        let yyyyddmm = (request.url).split("/")[2]; 

        let files = fs.readdirSync(BACKUP_DIR);
        let deleted = [];

        for (let file of files) 
        {
            let dateStr = file.split("_")[0].slice(0, 8);
            if (dateStr < yyyyddmm) 
            {
                fs.unlinkSync(path.join(BACKUP_DIR, file));
                deleted.push(file);
            }
        }

        return send(response, 200, { deleted });
    }
    else if (request.method === "GET" && request.url === "/backup") 
    {
        let files = fs.readdirSync(BACKUP_DIR);
        return send(response, 200, files);
    }
    else
    {
        return sendError(response, 404, 0, "не найдена конечная точка");
    }
});

server.listen(5000, () => console.log("сервер запущен"));