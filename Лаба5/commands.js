let SD = null;
let SC = null;
let SS = null;
let statsActive = false;

let statsRef = null;

function initCommands(server, DB, stats) 
{
    statsRef = stats; 

    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (input) => {
        const [cmd, arg] = input.trim().split(/\s+/);
        const x = parseInt(arg);
        switch (cmd) 
        {
            case "sd": handleSD(server, x); break;
            case "sc": handleSC(DB, x); break;
            case "ss": handleSS(x); break;
            default: console.log("Неизвестная команда:", cmd);
        }
    });
}

function handleSD(server, seconds) 
{
    if (SD) clearTimeout(SD);
    if (!isNaN(seconds)) 
    {
        console.log(`Сервер будет остановлен через ${seconds} секунд...`);
        SD = setTimeout(() => 
        {
            console.log("Остановка сервера...");
            server.close(() => process.exit(0));
        }, seconds * 1000);
    } else 
        console.log("Остановка отменена");
}

function handleSC(DB, seconds) 
{
    if (SC) 
    {
        clearInterval(SC);
        SC = null;
        console.log("Периодический commit остановлен");
    }

    if (!isNaN(seconds)) 
    {
        console.log(`Периодический commit каждые ${seconds} секунд`);
        SC = setInterval(async () => 
        {
            try 
            {
                await DB.commit();
                if (statsActive && statsRef) statsRef.commits++;
            } 
            catch (e) 
            {
                console.error("Ошибка commit:", e);
            }
        }, seconds * 1000);
        SC.unref();
    }
}

function handleSS(seconds) 
{
    if (statsActive) 
    {
        statsActive = false;
        if (statsRef) statsRef.end = new Date().toISOString();
        console.log("Сбор статистики остановлен");
        if (SS) clearTimeout(SS);
        SS = null;
        return;
    }

    if (!isNaN(seconds)) 
    {
        console.log(`Сбор статистики на ${seconds} секунд`);
        statsActive = true;
        if (statsRef) 
        {
            statsRef.start = new Date().toISOString();
            statsRef.end = null;
            statsRef.requests = 0;
            statsRef.commits = 0;
        }

        SS = setTimeout(() => 
        {
            statsActive = false;
            if (statsRef) statsRef.end = new Date().toISOString();
            console.log("Сбор статистики завершён");
        }, seconds * 1000);
        SS.unref();
    } 
    else 
        console.log("Сбор статистики не запущен (нет параметра)");
}

function incrementRequest() 
{
    if (statsActive && statsRef) statsRef.requests++;
}

function incrementCommit() 
{
    if (statsActive && statsRef) statsRef.commits++;
}

function getStats() 
{
    return statsRef;
}

function isStatsActive() 
{
    return statsActive;
}

module.exports = 
{
    initCommands,
    incrementRequest,
    incrementCommit,
    getStats,
    isStatsActive
};
