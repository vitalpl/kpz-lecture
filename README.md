# Вебконспект курсу ОК 24 «Конструювання програмного забезпечення»

Готовий статичний сайт на **VitePress**, сформований за універсальною робочою програмою ОК 24 (версія v2, 2026–2027 н.р., 4 кредити ЄКТС / 120 год) для **Самбірського фахового коледжу економіки та інформаційних технологій**.

## Що всередині

- `docs/index.md` — головна сторінка курсу (Hero, картки напрямків, швидкий доступ).
- `docs/syllabus/` — паспорт ОК 24, розподіл годин (60 + 60 = 120 год), критерії оцінювання ЄКТС, **AI Usage Policy**, список літератури (Б1–Б4, Д1–Д3, І1–І8).
- `docs/lectures/sem7/` та `docs/lectures/sem8/` — каркаси всіх **21 лекцій** (паспорт заняття, завдання С/р, питання Flipped Classroom, розгорнуті посилання на джерела).
- `docs/labs/` — каркаси всіх **15 лабораторних робіт** (завдання, чекліст здачі PR / тестів / лінтера / декларації ШІ).
- `docs/templates/` — готові шаблони для студентів: Spec-Driven Development, ADR, Pull Request із чеклістом OWASP Top 10, декларація використання ШІ.
- `.github/workflows/deploy.yml` — автопублікація на GitHub Pages.
- `.github/copilot-instructions.md` та `.antigravityignore` — базове налаштування під AI-редактори.

## Швидкий старт локально (Windows 10 / VS Code)

1. Розпакуйте архів у зручну папку, наприклад `D:\Courses\kpz`.
2. Відкрийте папку у VS Code і виконайте в терміналі:

```bash
npm install
npm run docs:dev
```

3. Відкрийте локальну адресу з термінала (зазвичай `http://localhost:5173/kpz/`).

## Експорт документів

GitHub Actions генерує Word і PDF для всіх сторінок контенту (крім головної) перед публікацією. Кнопки на сторінках завантажують готові файли; окремо доступний друк сторінки.

Для локальної генерації встановіть Pandoc і Python, а потім виконайте:

```bash
npm install
npx playwright install chromium
python scripts/export_docx.py
npm run docs:build
```

Запустіть `npm run docs:preview -- --host 127.0.0.1 --port 4173 --strictPort` в окремому терміналі та після запуску сервера виконайте `node scripts/export_pdf.mjs`. Word-файли створюються в `docs/public/exports/`, а готові Word і PDF — у `docs/.vitepress/dist/exports/`. Після завершення зупиніть сервер попереднього перегляду.

## Публікація на GitHub Pages (одноразове налаштування)

1. Створіть новий публічний репозиторій на GitHub, наприклад **`kpz`** (тоді сайт працюватиме за адресою `https://vitalpl.github.io/kpz/`).
   - Якщо оберете іншу назву репозиторію (наприклад, `kpz-lecture`), змініть один рядок у файлі `docs/.vitepress/config.mjs`:
     ```js
     base: '/kpz-lecture/',
     ```
2. Завантажте файли з цієї папки в гілку `main`:

```bash
git init
git add .
git commit -m "feat: initial VitePress site for KPZ course"
git branch -M main
git remote add origin https://github.com/vitalpl/kpz.git
git push -u origin main
```

3. У репозиторії GitHub відкрийте **Settings → Pages → Build and deployment → Source** і оберіть **GitHub Actions**.
4. Після завершення workflow **Deploy VitePress site to GitHub Pages** (вкладка **Actions**) сайт автоматично стане доступним за адресою `https://vitalpl.github.io/kpz/`.

## Корисні поради

- **Діаграми Mermaid:** у стартовій збірці плагін Mermaid навмисно не підключено, щоб уникнути конфліктів версій при першому `npm install`. Ви можете просто скопіювати налаштування Mermaid із вашого чинного репозиторію `3d-lecture`.
- **Посилання в РП (І8):** після першого деплою додайте URL сайту в документ робочої програми (пункт `(І8)`).
- **Файл `.docx` робочої програми для студентів:** якщо захочете викласти програму для завантаження, **спочатку видаліть останню знімну сторінку-чекліст**, експортуйте документ у PDF і покладіть у `docs/public/robocha-programa-kpz.pdf`.
