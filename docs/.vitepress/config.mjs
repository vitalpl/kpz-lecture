import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  lang: 'uk-UA',
  title: 'КПЗ · ОК 24',
  description: 'Вебконспект курсу «Конструювання програмного забезпечення» (Самбірський фаховий коледж економіки та ІТ)',
  base: '/kpz-lecture/',
  lastUpdated: true,

  vite: {
    optimizeDeps: {
      include: ['fastdom', 'fastdom/extensions/fastdom-promised.js']
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/kpz-lecture/logo.svg' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'КПЗ · ОК 24',

    nav: [
      { text: 'Головна', link: '/' },
      { text: 'Програма курсу', link: '/syllabus/' },
      { text: 'Лекції (21)', link: '/lectures/' },
      { text: 'Лабораторні (15)', link: '/labs/' },
      { text: 'Шаблони', link: '/templates/' }
    ],

    sidebar: {
      '/syllabus/': [
        {
          text: 'Офіційна програма (ОК 24)',
          items: [
            { text: 'Паспорт, мета, ЗК / СК / РН', link: '/syllabus/' },
            { text: 'Структура та години (120 год)', link: '/syllabus/schedule' },
            { text: 'Методи та шкала ЄКТС', link: '/syllabus/grading' },
            { text: 'Академічна доброчесність і AI Policy', link: '/syllabus/ai-policy' },
            { text: 'Рекомендована література', link: '/syllabus/literature' }
          ]
        }
      ],
      '/lectures/': [
        {
          text: 'Огляд лекцій',
          items: [{ text: 'Усі лекції курсу', link: '/lectures/' }]
        },
        {
          text: 'Семестр 7 (Лекції 1–9 · 18 год)',
          collapsed: false,
          items: [
          {
                    "text": "Л1. Базові поняття, принципи, стратегії та моделі конструювання ПЗ",
                    "link": "/lectures/sem7/l01"
          },
          {
                    "text": "Л2. Робота з вимогами: User Stories, Acceptance Criteria та Spec-Driven Development",
                    "link": "/lectures/sem7/l02"
          },
          {
                    "text": "Л3. Інтерфейсне макетування та легке клікабельне прототипування",
                    "link": "/lectures/sem7/l03"
          },
          {
                    "text": "Л4. Основи архітектурного моделювання: C4-модель, Diagrams as Code (Mermaid / Structurizr) та ADR",
                    "link": "/lectures/sem7/l04"
          },
          {
                    "text": "Л5. Проєктування взаємодії компонентів: залежності, контракти та сервісна структура",
                    "link": "/lectures/sem7/l05"
          },
          {
                    "text": "Л6. API-first проєктування програмних інтерфейсів (REST / OpenAPI)",
                    "link": "/lectures/sem7/l06"
          },
          {
                    "text": "Л7. Планування та управління конструюванням ПЗ",
                    "link": "/lectures/sem7/l07"
          },
          {
                    "text": "Л8. Аналіз продуктивності, профілювання та оптимізація програмного коду",
                    "link": "/lectures/sem7/l08"
          },
          {
                    "text": "Л9. AI-асистоване конструювання ПЗ: промпт- та контекст-інженерія",
                    "link": "/lectures/sem7/l09"
          }
]
        },
        {
          text: 'Семестр 8 (Лекції 10–21 · 24 год)',
          collapsed: false,
          items: [
          {
                    "text": "Л10. Сучасне середовище розробки, лінтери, форматери та статичний аналіз",
                    "link": "/lectures/sem8/l10"
          },
          {
                    "text": "Л11. Code Smells («запахи коду») та принципи рефакторингу",
                    "link": "/lectures/sem8/l11"
          },
          {
                    "text": "Л12. Стратегії рефакторингу, інспекція коду та базова безпека (OWASP Top 10)",
                    "link": "/lectures/sem8/l12"
          },
          {
                    "text": "Л13. Модульність, гнучкі практики (XP) та парне програмування",
                    "link": "/lectures/sem8/l13"
          },
          {
                    "text": "Л14. Автоматизоване модульне тестування, TDD та мокінг",
                    "link": "/lectures/sem8/l14"
          },
          {
                    "text": "Л15. Системи контролю версій Git і командні процеси на GitHub",
                    "link": "/lectures/sem8/l15"
          },
          {
                    "text": "Л16. Неперервна інтеграція та доставка (CI/CD) у GitHub Actions",
                    "link": "/lectures/sem8/l16"
          },
          {
                    "text": "Л17. Основи контейнеризації середовища розробки (Docker)",
                    "link": "/lectures/sem8/l17"
          },
          {
                    "text": "Л18. Поняття, призначення та критерії доцільності шаблонів проєктування",
                    "link": "/lectures/sem8/l18"
          },
          {
                    "text": "Л19. Твірні шаблони проєктування",
                    "link": "/lectures/sem8/l19"
          },
          {
                    "text": "Л20. Структурні шаблони проєктування",
                    "link": "/lectures/sem8/l20"
          },
          {
                    "text": "Л21. Поведінкові шаблони проєктування та комплексна інтеграція курсу",
                    "link": "/lectures/sem8/l21"
          }
]
        }
      ],
      '/labs/': [
        {
          text: 'Огляд практикуму',
          items: [{ text: 'Усі лабораторні (15 робіт)', link: '/labs/' }]
        },
        {
          text: 'Семестр 7 (ЛР №1–№7 · 14 год)',
          collapsed: false,
          items: [
          {
                    "text": "ЛР №1. Робота з вимогами: User Stories, Acceptance Criteria та Spec-Driven Development",
                    "link": "/labs/lab01"
          },
          {
                    "text": "ЛР №2. Інтерфейсне макетування та легке клікабельне прототипування",
                    "link": "/labs/lab02"
          },
          {
                    "text": "ЛР №3. Основи архітектурного моделювання: C4-модель, Diagrams as Code (Mermaid / Structurizr) та ADR",
                    "link": "/labs/lab03"
          },
          {
                    "text": "ЛР №4. Проєктування взаємодії компонентів: залежності, контракти та сервісна структура",
                    "link": "/labs/lab04"
          },
          {
                    "text": "ЛР №5. API-first проєктування програмних інтерфейсів (REST / OpenAPI)",
                    "link": "/labs/lab05"
          },
          {
                    "text": "ЛР №6. Планування та управління конструюванням ПЗ",
                    "link": "/labs/lab06"
          },
          {
                    "text": "ЛР №7. AI-асистоване конструювання ПЗ: промпт- та контекст-інженерія",
                    "link": "/labs/lab07"
          }
]
        },
        {
          text: 'Семестр 8 (ЛР №8–№15 · 16 год)',
          collapsed: false,
          items: [
          {
                    "text": "ЛР №8. Сучасне середовище розробки, лінтери, форматери та статичний аналіз",
                    "link": "/labs/lab08"
          },
          {
                    "text": "ЛР №9. Стратегії рефакторингу, інспекція коду та базова безпека (OWASP Top 10)",
                    "link": "/labs/lab09"
          },
          {
                    "text": "ЛР №10. Автоматизоване модульне тестування, TDD та мокінг",
                    "link": "/labs/lab10"
          },
          {
                    "text": "ЛР №11. Системи контролю версій Git і командні процеси на GitHub",
                    "link": "/labs/lab11"
          },
          {
                    "text": "ЛР №12. Неперервна інтеграція та доставка (CI/CD) у GitHub Actions",
                    "link": "/labs/lab12"
          },
          {
                    "text": "ЛР №13. Твірні шаблони проєктування",
                    "link": "/labs/lab13"
          },
          {
                    "text": "ЛР №14. Структурні шаблони проєктування",
                    "link": "/labs/lab14"
          },
          {
                    "text": "ЛР №15. Поведінкові шаблони проєктування та комплексна інтеграція курсу",
                    "link": "/labs/lab15"
          }
]
        }
      ],
      '/templates/': [
        {
          text: 'Інженерні шаблони курсу',
          items: [
            { text: 'Огляд шаблонів', link: '/templates/' },
            { text: 'Spec-Driven Development (SDD)', link: '/templates/sdd-spec' },
            { text: 'Architecture Decision Record (ADR)', link: '/templates/adr-template' },
            { text: 'Pull Request + OWASP Top 10', link: '/templates/pr-template' },
            { text: 'Декларація використання ШІ', link: '/templates/ai-declaration' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Пошук', buttonAriaLabel: 'Пошук по курсу' },
          modal: {
            noResultsText: 'Нічого не знайдено для',
            resetButtonTitle: 'Очистити пошук',
            footer: { selectText: 'обрати', navigateText: 'навігація', closeText: 'закрити' }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: 'На цій сторінці'
    },

    docFooter: {
      prev: 'Попередня сторінка',
      next: 'Наступна сторінка'
    },

    lastUpdated: { text: 'Оновлено' },
    returnToTopLabel: 'Вгору',
    sidebarMenuLabel: 'Меню',
    darkModeSwitchLabel: 'Тема',
    lightModeSwitchTitle: 'Світла тема',
    darkModeSwitchTitle: 'Темна тема',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vitalpl/kpz' }
    ],

    footer: {
      message: 'Самбірський фаховий коледж економіки та інформаційних технологій · ЦК ІТ та робототехніки',
      copyright: 'Викладач: Віталій Плекан · 2026–2027 н.р.'
    }
  }
}))
