# Игра «Перемещение гнома»

[![Build and Deploy to GitHub Pages](https://github.com/ExFafurion/Pic/actions/workflows/ci.yml/badge.svg)](https://github.com/ExFafurion/Pic/actions/workflows/ci.yml)

**GitHub Pages**: https://ExFafurion.github.io/Pic/

## Описание

Проект реализует игровое поле 4x4, на котором случайным образом перемещается персонаж (гном) с интервалом в 1 секунду.  
Перемещение происходит с помощью смены родительского элемента (без использования `removeChild`).

## Технологии

- JavaScript (ES6+)
- Webpack (сборка, dev-сервер, обработка стилей и изображений)
- ESLint (Airbnb стиль)
- Jest (заготовка для тестов)
- GitHub Actions (автоматический деплой на GitHub Pages)

## Запуск локально

```bash
npm install
npm start