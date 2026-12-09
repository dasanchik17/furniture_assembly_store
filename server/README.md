# Backend: Node.js + Express + PostgreSQL

Здесь только структура и TODO-комментарии. Реализации API, SQL, подключения к БД и запуска сервера нет: их ты пишешь сам. Зависимости не установлены. Серверные файлы используют JavaScript и ES-модули (`import/export`), frontend — TypeScript.

## Структура

```text
server/
  src/
    server.js                         # Точка входа, запуск сервера
    app.js                            # Настройка Express
    config/
      env.js                          # Переменные окружения
      db.js                           # Пул подключений PostgreSQL (pg)
    routes/
      index.js                        # Подключение маршрутов
      requests.routes.js              # URL и HTTP-методы заявок
    controllers/
      requests.controller.js          # req, res, HTTP-статусы
    services/
      requests.service.js             # Логика обработки заявки
    repositories/
      requests.repository.js          # SQL-запросы к PostgreSQL
    validators/
      requests.validator.js           # Проверка входных данных
    middleware/
      error.middleware.js             # Обработка ошибок
  database/
    migrations/
      001_create_assembly_requests.sql # Заготовка миграции, SQL пока нет
    seeds/                            # Будущие тестовые данные
  .env.example
  package.json
```

Путь запроса: `routes → validator → controller → service → repository → PostgreSQL`. В обратную сторону результат возвращается контроллеру, который отвечает клиенту JSON. Не обязательно писать все слои за один раз: сначала добейся рабочего простого маршрута.

## В каком порядке писать

1. В этой папке самостоятельно установи Express, pg и необходимые инструменты. В `package.json` добавь команды запуска после реализации точки входа.
2. Создай Express-приложение в `src/app.js` и запусти его из `src/server.js`.
3. Реализуй `GET /api/health`, проверь ответ.
4. Настрой окружение по `.env.example`, создай базу PostgreSQL и пул в `src/config/db.js`.
5. Напиши миграцию `database/migrations/001_create_assembly_requests.sql`.
6. Реализуй `POST /api/requests` через файлы заявок.
7. Добавь валидацию и обработку ошибок, проверь корректные и неправильные данные.
8. Когда API будет готов, подключи его во frontend через `client/src/services/inquiry.service.ts`. Сейчас там только подготовка текста демозаявки.

## Первая таблица

Предлагаемые поля `assembly_requests`: `id`, `category`, `city`, `description`, `name`, `phone`, `quantity`, `preferred_date`, `status`, `created_at`. Типы, ограничения и SQL ты определяешь и пишешь самостоятельно. Для реальной заявки нужен способ связи с клиентом — согласуй обязательность телефона перед подключением текущей демоформы.

SQL пиши в репозитории и миграциях, параметры подключения — в config. Доступ к БД из React не нужен. Секреты хранятся в `server/.env`, не в переменных `VITE_*`.

## Окружение

- `PORT` — порт Express, например 3000.
- `CLIENT_ORIGIN` — адрес frontend; укажи фактический порт Vite (5173 или 5174).
- `DATABASE_URL` — строка подключения к твоей PostgreSQL.

Копирование `.env.example` само по себе не запускает сервер и не загружает переменные: загрузку окружения реализуй в своей точке входа. На этом этапе нет авторизации, уведомлений и админ-панели.
