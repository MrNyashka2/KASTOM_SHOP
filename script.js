// Получаем объект WebApp
const tg = window.Telegram.WebApp;

// Авто-расширение на всю высоту
tg.expand();

// Подгоняем тему сайта под Telegram
document.body.style.background = tg.backgroundColor;
document.body.style.color = tg.textColor;

// Выводим данные пользователя
const userBlock = document.getElementById("user");

if (tg.initDataUnsafe.user) {
  userBlock.innerText =
    `Ты зашел как ${tg.initDataUnsafe.user.first_name} (@${tg.initDataUnsafe.user.username || "без username"})`;
} else {
  userBlock.innerText = "Не удалось получить данные пользователя 😢";
}

// Кнопка отправки данных обратно в бота
document.getElementById("sendBtn").addEventListener("click", () => {
  tg.sendData(JSON.stringify({
    action: "button_clicked",
    time: Date.now()
  }));
});
