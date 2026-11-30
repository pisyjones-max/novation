# Прогресс
- [x] шаг 0: перенос в GitHub, npm install, build зелёный
- [x] шаг 1: блок услуги = 100svh минус панели (--panels), clamp/height-media, scroll-margin-top
- [x] шаг 2: netlify.toml (Node 22, npm run build); проект Netlify подключает пользователь
- [x] шаг 2: пропущен, деплой не нужен
- [x] шаг 3: 8 SVG услуг (public/illustrations, ~1 КБ), иконки процесса и преимуществ (ui/icon.tsx), OG 1200x630 уже есть
- [x] шаг 4: контакты в src/config/site.ts (телефон, почта, домен ads.msk.ru); Telegram/WhatsApp — заглушки, на сайте скрыты до замены
- [ ] шаги 5–8: не начаты
- [x] Шаг 5: визуалы услуг 1-4 (src/components/visuals: Яндекс Бизнес, Авито, Сайты, Магазины); 5-8 ждут команды
- [x] Шаг 5 (визуалы): услуги 5-8 (Реклама, Маркетплейсы, SEO, Автоматизация), иконки в блоках убраны
- [x] Визуалы: поправлены плашка Авито и карточка «Инфографика» (Маркетплейсы)

- [x] Шаг 7: раздел «Проекты» — /proekty, /proekty/[slug], блок на главной, меню, sitemap, JSON-LD
- [x] Шаг 5: SEO — OG-картинка с кириллицей (шрифт в src/assets/fonts), manifest, error.tsx, Метрика по NEXT_PUBLIC_YM_ID
- [x] Шаг 6: формы — согласие на ПДн, клиентская и серверная валидация, honeypot, лимит частоты 5/10 мин, честное сообщение, если каналы не заданы
- [x] Шаг 8: финал — typecheck и build без ошибок, sitemap.xml (7 URL) и robots.txt собираются
- [x] Задача 1: визуалы Авито и Маркетплейсов уже исправлены (06b3622), пропущено
- [x] Задача 2: /privacy переписана, operator в site.ts (пустые поля = [укажите]); PROGRESS.md уже UTF-8 без BOM
- [x] Задача 3: scripts/deploy.sh (+x) и .github/workflows/deploy.yml (деплой только при vars.DEPLOY_ENABLED == 'true')

- [x] Zadacha 9: skriny keysov 2:1 (cover, top), shapka 90% + blur, yakorya ok (scroll-margin 90px)
