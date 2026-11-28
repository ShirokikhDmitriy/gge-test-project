# GGE Test Project

Тестовое приложение на [Vite](https://vitejs.dev/) с [React](https://react.dev/) и
[TypeScript](https://www.typescriptlang.org/), собранное по архитектуре
Feature-Sliced Design. Включает сайдбар с двумя разделами и импорт JSON-файлов
в виртуализированную таблицу.

## Возможности

- **Сайдбар** с разделами «Главная» и «Импорт файла» (адаптивный: на узких экранах
  превращается в верхнюю панель).
- **Импорт JSON**: кнопка открывает системный диалог выбора файла, проверяется
  расширение `.json` и MIME-тип.
- **Прогресс загрузки**: файл читается через `FileReader`, полоса прогресса
  заполняется до 100%.
- **Валидация и парсинг**: некорректный или пустой JSON показывает понятную
  ошибку вместо падения приложения.
- **Виртуализированная таблица**: одновременно видны только 10 строк, остальные
  подставляются при прокрутке (реализовано без сторонних библиотек).

## Требования

- **Node.js** версии `18+` (рекомендуется LTS, например 20 или 22)
- **npm** (устанавливается вместе с Node.js)

Проверить версии:

```bash
node -v
npm -v
```

## Запуск проекта

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Запустите dev-сервер с горячей перезагрузкой:

   ```bash
   npm run dev
   ```

3. Откройте в браузере адрес, который выведет Vite (по умолчанию <http://localhost:5173>).
   Страница также откроется автоматически.

## Доступные команды

| Команда                | Описание                                           |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Запуск dev-сервера с HMR                           |
| `npm run build`        | Проверка типов и production-сборка в папку `dist/` |
| `npm run preview`      | Локальный просмотр собранной версии из `dist/`     |
| `npm run typecheck`    | Только проверка типов TypeScript без сборки        |
| `npm run lint`         | Проверка кода ESLint                               |
| `npm run lint:fix`     | Автоисправление ошибок ESLint                      |
| `npm run format`       | Форматирование всех файлов Prettier                |
| `npm run format:check` | Проверка форматирования без изменений файлов       |
| `npm run check`        | Типы + ESLint + проверка форматирования            |

## Линтинг и форматирование

- **ESLint 9** (flat config) — [`eslint.config.js`](eslint.config.js): правила
  `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`,
  `eslint-plugin-react-refresh`, плюс дополнительные правила качества кода
  (`eqeqeq`, `prefer-const`, `no-var`, `no-console`, сортировка импортов типов).
  Конфликтующие с Prettier правила отключены через `eslint-config-prettier`.
- **Prettier 3** — [`.prettierrc.json`](.prettierrc.json): одинарные кавычки,
  точка с запятой, ширина строки 80, `trailingComma: all`. Игнорируемые пути
  перечислены в [`.prettierignore`](.prettierignore).
- **EditorConfig** — [`.editorconfig`](.editorconfig): отступ 2 пробела, UTF-8,
  переводы строк LF.

Для редактора рекомендованы расширения из [`.vscode/extensions.json`](.vscode/extensions.json)
(ESLint, Prettier, EditorConfig). Проверить всё сразу перед коммитом:

```bash
npm run check
```

## Архитектура: Feature-Sliced Design

Проект организован по методологии
[Feature-Sliced Design](https://feature-sliced.design/): код разбит на слои,
слои — на слайсы, слайсы — на сегменты (`ui`, `model`, `lib`, `api`, `config`).
Слои могут импортировать только нижележащие: `app` → `pages` → `widgets` →
`features` → `entities` → `shared`. Импорты между слайсами идут только через
публичный API (`index.ts`).

```text
src/
├── app/                          # Инициализация и layout приложения
│   ├── App.tsx                   # Сайдбар + переключение страниц
│   ├── App.css                   # Layout: сайдбар + контент
│   ├── index.ts                  # Публичный API слоя
│   └── styles/index.css          # Глобальные стили
├── pages/                        # Страницы
│   ├── home/                     # Главная: текст о тестовом проекте GGE
│   └── json-import/              # Импорт файла
├── widgets/                      # Крупные самостоятельные блоки
│   ├── sidebar/                  # Боковая навигация (2 пункта)
│   └── json-importer/            # Кнопка импорта, прогресс, таблица
├── features/                     # Пользовательские действия
│   └── json-import/              # model/useJsonImport + lib (валидация, чтение)
└── shared/                       # Переиспользуемый код без бизнес-логики
    ├── ui/                       # Button, ProgressBar, VirtualTable
    ├── lib/                      # Утилиты (cn)
    └── config/                   # Константы приложения и NAV_ITEMS
```

### Алиасы путей

Для каждого слоя настроен собственный алиас (`vite.config.ts` + `tsconfig.json`),
поэтому импорты не зависят от вложенности файла. Общий `@/*` указывает на `src/*`.

| Алиас       | Путь           | Пример импорта                                          |
| ----------- | -------------- | ------------------------------------------------------- |
| `@app`      | `src/app`      | `import { App } from '@app/App'`                        |
| `@pages`    | `src/pages`    | `import { HomePage } from '@pages/home'`                |
| `@widgets`  | `src/widgets`  | `import { Sidebar } from '@widgets/sidebar'`            |
| `@features` | `src/features` | `import { useJsonImport } from '@features/json-import'` |
| `@shared`   | `src/shared`   | `import { Button } from '@shared/ui'`                   |
| `@`         | `src`          | `import { cn } from '@/shared/lib'`                     |

## С чего начать

- Layout и переключение страниц — [`src/app/App.tsx`](src/app/App.tsx)
- Пункты навигации — [`src/shared/config/navigation.ts`](src/shared/config/navigation.ts)
- Логика импорта JSON (валидация, чтение, парсинг) — [`src/features/json-import/model/useJsonImport.ts`](src/features/json-import/model/useJsonImport.ts)
- Виртуализированная таблица — [`src/shared/ui/VirtualTable/VirtualTable.tsx`](src/shared/ui/VirtualTable/VirtualTable.tsx)
- Глобальные стили и тема — [`src/app/styles/index.css`](src/app/styles/index.css)
- Разметка главной страницы — [`src/pages/home/ui/HomePage.tsx`](src/pages/home/ui/HomePage.tsx)
- Базовые UI-компоненты — [`src/shared/ui`](src/shared/ui)

При добавлении нового кода придерживайтесь правила: файл кладётся в слой, соответствующий
его ответственности, а наружу слайс экспортирует только необходимое через `index.ts`.

## Сборка для production

```bash
npm run build
```

Результат появится в папке `dist/`. Проверить его локально можно командой:

```bash
npm run preview
```

## Примечание по `npm audit`

`npm audit` может сообщать об уязвимости в `esbuild`, которая затрагивает только
локальный dev-сервер (проблема касается dev-инструментов, а не production-бандла).
Исправление доступно только при переходе на более новую мажорную версию Vite
(`npm audit fix --force`), что является breaking change. Для учебного/стартового
проекта это предупреждение можно игнорировать.
