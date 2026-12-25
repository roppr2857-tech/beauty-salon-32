# Beauty Salon 32 — безопасная публикация на Netlify

Токен бота **не хранится в файлах сайта**: он задаётся только в Environment Variables
панели Netlify, а заявку отправляет серверная функция `netlify/functions/booking.js`.
Поэтому ссылку можно спокойно публиковать и в дальнейшем передавать покупателю.

## Что требуется от вас
1. Аккаунт **GitHub** (бесплатно) — репозиторий с файлами этого пакета.
2. Аккаунт **Netlify** (бесплатно, можно войти через GitHub).

## Шаги
1. Создайте репозиторий на github.com (можно приватным) и загрузите **все файлы**
   из этого пакета, сохраняя структуру папок:
   - `netlify.toml`
   - `netlify/functions/booking.js`
   - `index.html`
   - `*.jpg`, `hero.jpg`
2. На https://app.netlify.com → **Add new site → Import an existing project** → выберите репозиторий.
   Netlify сам прочитает `netlify.toml`:
   - Publish directory: `.` (root)
   - Functions directory: `netlify/functions`
3. Перед нажатием **Deploy site** откройте **Environment variables** (или Site settings → Environment variables)
   и добавьте:
   - `TELEGRAM_BOT_TOKEN` = токен от @BotFather
   - `TELEGRAM_CHAT_ID` = `5098260051`
   (значения лежат в файле `deploy-keys.txt` рядом с этой папкой)
4. Нажмите **Deploy site** и подождите 1–2 минуты.
5. Откройте выданную ссылку `https://xxx.netlify.app` и отправьте тестовую заявку.

## Проверка и логи
- Если заявка не пришла: Netlify → ваш сайт → **Functions → booking → Logs**.
- Проверить функцию напрямую можно через DevTools → Network → POST `/.netlify/functions/booking`.

## Для будущей продажи сайта
- Сайт не содержит чужих ключей и токенов в коде — всё вынесено в переменные окружения.
- Покупателю можно передать репозиторий права на сайт Netlify (Site settings → Team / Transfer)
  и выдать новый токен бота от @BotFather.
- При желании подключите своё доменное имя: Netlify → **Domain management → Add custom domain** (бесплатно, с HTTPS).
