# Мастер мебели

**Презентационный frontend сервиса сборки мебели в Абхазии.**

[![Проверка frontend](https://github.com/dasanchik17/furniture_assembly_store/actions/workflows/frontend.yml/badge.svg?branch=codex%2Ffeature%2Ffrontend)](https://github.com/dasanchik17/furniture_assembly_store/actions/workflows/frontend.yml)

![Демонстрационное изображение сервиса сборки мебели](client/public/images/assembly.webp)

## Что уже работает

Адаптивная страница, услуги, анимации, фотогалерея с фильтрами и просмотрщиком, FAQ и подготовка обращения с копированием. Фотографии демонстрационные; реальные заявки не отправляются.

React · TypeScript · Vite · Tailwind CSS · будущий Express API · PostgreSQL

[Код frontend](client/) · [Структура backend](server/) · [Gitflow](docs/GITFLOW.md) · [План задач](docs/BACKLOG.md)

Проект разделён на независимые `client` и `server`:

- **P**ostgreSQL — будущее хранилище заявок.
- **E**xpress — будущий HTTP API.
- **R**eact + TypeScript + Vite + Tailwind CSS — работающий frontend.
- **N**ode.js — среда выполнения backend.

Frontend сохранён и разобран на компоненты. Backend содержит только структуру и комментарии-задания: реализацию автор проекта пишет самостоятельно.

```text
furniture_assembly_store/
  client/                  # React, Vite, TypeScript
    public/                # Фотографии и лицензии
    src/
      app/                 # Сборка приложения
      components/          # Формы, layout, фото, иконки, просмотрщик
      sections/            # Разделы страницы
      hooks/               # Анимации и активный раздел
      config/              # Бренд, услуги, тексты, отзывы, навигация
      services/            # Адаптер обращения, будущая работа с API
      types/               # Типы данных frontend
      utils/               # Общие функции
      styles/              # Стили сайта
      main.tsx             # Точка входа React
    package.json
  server/                  # Заготовка Node.js + Express + PostgreSQL
    src/
      config/
      routes/
      controllers/
      services/
      repositories/
      validators/
      middleware/
      app.js
      server.js
    database/
      migrations/
      seeds/
    package.json
  docs/                    # Направление дизайна и источники изображений
  package.json             # Удобные команды для client из корня
```

## Запуск frontend из корня

```sh
npm run install:client
npm run dev
```

Требуется Node.js 22; версия указана в `.nvmrc`. Frontend устанавливается из lock-файла в `client/`.

Можно запускать напрямую:

```sh
cd client
npm install
npm run dev
```

Для сохранения прежнего порта предпросмотра из корня: `npm run dev -- --port 5174`.

## Проверки и сборка

Из корня работают `npm run build`, `npm run lint`, `npm run typecheck` и `npm run preview`. Production-файлы находятся в `client/dist/`.

Backend не запускается: в нём пока нет реализации и установленных зависимостей. Начни с [инструкции server](server/README.md).

## Форматирование

`npm run format` аккуратно форматирует frontend, `npm run format:check` проверяет форматирование. Настройки находятся в `client/.prettierrc.json`. Backend-заготовки эти команды не меняют.

## Документация

- [Frontend: структура и подключение API](client/README.md)
- [Backend: назначение файлов и порядок реализации](server/README.md)
- [Направление дизайна](docs/DESIGN_DIRECTION.md)
- [Источники изображений и шрифтов](docs/IMAGE_SOURCES.md)

## Процесс разработки

Одна задача → ветка от develop → русские коммиты → pull request → ревью и проверки → слияние. Правила описаны в [GITFLOW.md](docs/GITFLOW.md), следующие задачи — в [BACKLOG.md](docs/BACKLOG.md).

Сайт остаётся локальной демонстрацией. Форма готовит текст обращения, не отправляет его и не сохраняет персональные данные в localStorage. Публикация не выполнялась.
