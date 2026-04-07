  import TelegramBot from "node-telegram-bot-api";
  const bot = new TelegramBot("8417967514:AAF376_Omv9O3OxorhWXq6YJrCR0qncdwlQ", {
    polling: true,
  });


  bot.onText(/\/ketmon/, (msg) => {
    bot.sendMessage(msg.chat.id, "Hello, how are you");
  });

  bot.onText(/\/tesha/, (msg) => {
    bot.sendMessage(msg.chat.id, "You accessed tesha command");
  });

  bot.onText(/\/image/, (msg) => {
    bot.sendPhoto(msg.chat.id, "lion.jpg");
    bot.send;
  });

  bot.onText(/\/students/, (msg) => {
    const options = {
      reply_markup: {
        keyboard: [["Otabek"], ["Xojiakbar"], ["Botirbek"]],
      },
    };

    bot.sendMessage(msg.chat.id, "Choose a student", options);
  });

  bot.onText(/\/users/, async (msg) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    const usersString = users.map(user => user.name + ": " + user.phone).join("\n")
    bot.sendMessage(msg.chat.id, usersString)
  })

  bot.on("message", (msg) => {
    let text;
    if (msg.text === "Botirbek") {
      text = "Non-jew guy";
    } else if (msg.text === "Otabek") {
      text = "Multitasking guy";
    } else if (msg.text === "Xojiakbar") {
      text = "Small guy";
    } else {
      text = "Something else";
    }
    bot.sendMessage(msg.chat.id, text);
  });

  console.log("Bot is running");
