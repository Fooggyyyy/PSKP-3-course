const express = require("express");
const sendmail = require("sendmail")();
const fs = require("fs");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    let html = fs.readFileSync('./form.html')
    res.end(html);
});

app.post("/send", (req, res) => {
  const { from, to, subject, message } = req.body;

  if (!from || !to) 
  {
    return res.send(`
      <h3>Ошибка: поля 'From' и 'To' обязательны.</h3>
      <a href="/">Назад</a>`);
  }

  sendmail(
    {
      from,
      to,
      subject: subject || "(без темы)",
      html: message ? `<pre>${message}</pre>` : "",
    },
    (err, reply) => {
      if (err) {
        console.error("Ошибка отправки:", err);
        res.send(`
          <h3>Ошибка при отправке письма:</h3>
          <pre>${err}</pre>
          <a href="/">Назад</a>
        `);
      } else {
        console.log("Письмо отправлено:", reply);
        res.send(`
          <h3>Письмо успешно отправлено!</h3>
          <a href="/">Отправить ещё</a>
        `);
      }
    }
  );
});

app.listen(5000, () => {
  console.log(`http://localhost:5000`);
});