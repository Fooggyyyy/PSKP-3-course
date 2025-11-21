const express = require("express");
const path = require("path");
const fs = require("fs");
const m0603 = require("m0603ph");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    let html = fs.readFileSync('./form06-03.html')
    res.end(html);
});

app.post("/send", (req, res) => {
  const message = req.body.message || "";
  m0603.send(message); 
  res.send("<h3>Сообщение отправлено через m0603!</h3><a href='/'>Назад</a>");
});

app.listen(5000, () => {
  console.log(`http://localhost:5000`);
})
