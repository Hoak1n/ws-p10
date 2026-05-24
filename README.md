# Node.js CI + Deployment

Практична робота № 10
Рішення практичних завдань у розділі Practice 10 - CI + Deployment

## Список виконаних завдань та їх мета:

1. ENV CONFIG - Навчилися зчитувати порт сервера через `process.env.PORT` замість аргументів командного рядка, що є стандартною практикою для production-середовищ
2. GITHUB ACTIONS - Створено мінімальний CI workflow у `.github/workflows/autograde.yml`, який автоматично встановлює залежності та запускає тести при кожному `push` або `pull_request`
3. PRODUCTION HARDENING - Реалізовано production-готовий HTTP-сервер із healthcheck ендпоінтом `/health`, безпечною обробкою помилок на `/boom`, заголовками безпеки (X-Content-Type-Options, X-Frame-Options, Referrer-Policy) та підтримкою CORS

## Як запустити:

Для запуску будь-якого рішення використовуйте команду: `PORT=3000 node <назва_файлу>.js`
Наприклад: `PORT=3000 node env_config.js`

## Результат:

![Completed](./assets/completed.png)
