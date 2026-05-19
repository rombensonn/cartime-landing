# CarTime Landing

Production-ready одностраничный сайт автосервиса CarTime в Химках: Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, backend endpoint для заявок, SEO и юридические страницы.

## Запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Проверки

```bash
npm run lint
npm run build
npm run start
```

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните значения.

Email является основным каналом заявок:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `LEADS_EMAIL_TO`
- `LEADS_EMAIL_FROM`

Если SMTP не заполнен, заявка логируется в консоль и endpoint возвращает успех. Для строгого production-режима установите `REQUIRE_EMAIL_DELIVERY=true`, тогда отсутствие SMTP даст `server_error`.

## Telegram

Опционально заполните:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

После этого заявка дополнительно уйдёт в Telegram. Ошибка Telegram не блокирует email-отправку.

## CRM

Для будущего подключения CRM заполните `CRM_WEBHOOK_URL`. Endpoint отправит туда структурированную заявку:

```json
{
  "name": "Имя",
  "phone": "+7 (985) 456-33-00",
  "car": "Марка и модель",
  "service": "Диагностика",
  "comment": "Комментарий",
  "preferredTime": "Сегодня после 15:00",
  "source": "landing-main-form",
  "consent": true,
  "createdAt": "2026-05-18T00:00:00.000Z"
}
```

## SEO и домен

1. Укажите реальный домен в `NEXT_PUBLIC_SITE_URL`.
2. Проверьте `app/sitemap.ts`, `app/robots.ts`, Open Graph и JSON-LD в `lib/seo.ts`.
3. Подключите Яндекс.Метрику или Google Analytics через отдельный компонент/script после получения ID счётчика.
4. После деплоя отправьте sitemap в Яндекс.Вебмастер и Google Search Console.

## Юридические страницы

Страницы `/privacy`, `/consent`, `/terms` содержат базовые шаблоны и явные TODO. Перед запуском нужно заполнить реквизиты оператора персональных данных, email для обращений и юридические данные.

## Визуальные материалы

Hero использует replaceable SVG-заглушку `public/images/cartime-service-placeholder.svg`. После получения реальных фото сервиса замените файл или обновите путь в `components/Hero.tsx` и `lib/seo.ts`.

## Деплой

Быстрый вариант:

1. Загрузить проект в GitHub.
2. Подключить репозиторий в Vercel.
3. Добавить env-переменные из `.env.example`.
4. Назначить домен.
5. Проверить форму, sitemap, robots и кликабельность телефона/WhatsApp.
