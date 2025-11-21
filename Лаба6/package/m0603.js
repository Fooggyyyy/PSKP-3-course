const sendmail = require("sendmail")();

const FIXED_EMAIL = "dawedoh354@memeazon.com";
 
function send(text) {
  sendmail(
    {
      from: "iriwisiri@gmail.com",
      to: FIXED_EMAIL,
      subject: "Сообщение из функции m0603.send()",
      html: `<pre>${text}</pre>`,
    },
    (err, reply) => {
      if (err) {
        console.error("Ошибка при отправке:", err);
      } else {
        console.log("Письмо успешно отправлено на", FIXED_EMAIL);
      }
    }
  );
}

module.exports = { send };
