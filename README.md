# Контрольная точка №3 - Модели Sequelize

## Описание
Консольное приложение на Node.js с использованием Sequelize и SQLite. Тема: **Кино**.

## Модели
- **Genre** — жанр фильма
  - `name` (STRING, unique, notNull)
- **Movie** — фильм
  - `title` (STRING, notNull)
  - `year` (INTEGER)
  - `genreId` (FK → Genre)

## Связь
Genre **1:N** Movie 

## Запросы
1. `findAll()` — все жанры
2. `findByPk()` — жанр по id
3. `findAll({ where })` — фильмы после 2010 года
4. `findAll({ include })` — все фильмы с жанрами
5. `create()` — добавить новый фильм

## Запуск