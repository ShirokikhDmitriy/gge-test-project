# GGE Test Project

Тестовое приложение на [Vite](https://vitejs.dev/) с [React](https://react.dev/),
[TypeScript](https://www.typescriptlang.org/) и [Redux Toolkit](https://redux-toolkit.js.org/),
собранное по архитектуре Feature-Sliced Design. Включает сайдбар с двумя
разделами и загрузку JSON с `jsonplaceholder.typicode.com/photos` в
виртуализированную таблицу.

## Возможности

- **Сайдбар** с разделами «Главная» и «Импорт файла» (адаптивный: на узких экранах
  превращается в верхнюю панель).
- **Источник как пропс**: `JsonImporter` получает `source` (`id`, `title`, `url`),
  поэтому один виджет работает с любым API; по умолчанию —
  [`jsonplaceholder.typicode.com/photos`](https://jsonplaceholder.typicode.com/photos)
  (5000 объектов: `albumId`, `id`, `title`, `url`, `thumbnailUrl`).
- **Чанковая обработка**: данные обрабатываются чанками по 500 строк, между
  чанками пауза 1 секунда, прогресс обновляется после каждого чанка.
- **Отмена загрузки**: пока идёт запрос или обработка, доступна кнопка
  «Отменить» — она прерывает HTTP-запрос и цикл обработки.
- **Обработка ошибок**: сетевые ошибки и некорректный ответ показываются
  понятным сообщением вместо падения приложения.
- **Redux Toolkit + RTK Query**: универсальный эндпоинт `getJson(url)` запрашивает
  и кэширует данные по URL-аргументу, а состояние обработки хранится в slice.
- **Виртуализированная таблица**: одновременно видны только 10 строк, остальные
  подставляются при прокрутке — виртуализация на
  [TanStack Virtual](https://tanstack.com/virtual).
- **Поиск по таблице**: поле ввода с debounce 300 мс, поиск стартует без кнопки,
  найденные строки фильтруются, совпадения подсвечиваются.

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

3. Откройте в браузере <http://localhost:5173>.

## Запуск в Docker

Нужен Docker Desktop (или Docker Engine с Compose v2).

```bash
docker compose -f ci_cd/docker-compose.yml up --build
```

Приложение будет доступно на <http://localhost:5173>. Проверить статус контейнера
(включая healthcheck):

```bash
docker compose -f ci_cd/docker-compose.yml ps
```

Остановить:

```bash
docker compose -f ci_cd/docker-compose.yml down
```

Как устроено:

- [`ci_cd/Dockerfile`](ci_cd/Dockerfile) — multi-stage. Этап `checks` устанавливает
  зависимости (`npm ci`) и выполняет `npm run check` (TypeScript + ESLint + Prettier).
  Любое нарушение **останавливает сборку**, dev-образ не создаётся. Этап `dev`
  запускает Vite.
- [`ci_cd/docker-compose.yml`](ci_cd/docker-compose.yml) — контекст сборки — корень
  проекта (`context: ..`), проброс порта `5173`, bind-mount исходников для HMR,
  анонимный volume для `node_modules`, polling для отслеживания файлов на
  Windows/macOS и healthcheck через `wget` каждые 10 секунд.
- [`ci_cd/Dockerfile.dockerignore`](ci_cd/Dockerfile.dockerignore) — исключает
  `node_modules`, `dist`, `.git`, `people.json` и прочее из контекста сборки.

Если сборка остановилась на этапе проверок — исправьте нарушения
(`npm run format`, `npm run lint:fix`) и повторите `docker compose up --build`.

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
│   ├── App.tsx                   # Провайдер store, сайдбар, страницы
│   ├── App.css                   # Layout: сайдбар + контент
│   ├── index.ts                  # Публичный API слоя
│   ├── store/                    # configureStore + типизированные хуки
│   └── styles/index.css          # Глобальные стили
├── pages/                        # Страницы
│   ├── home/                     # Главная: текст о тестовом проекте GGE
│   └── json-import/              # Импорт файла
├── widgets/                      # Крупные самостоятельные блоки
│   ├── sidebar/                  # Боковая навигация (2 пункта)
│   └── json-importer/            # Кнопка импорта, прогресс, таблица
├── features/                     # Пользовательские действия
│   └── json-import/              # api (RTK Query, URL из пропса) + slice + lib
└── shared/                       # Переиспользуемый код без бизнес-логики
    ├── ui/                       # Button, HighlightedText, ProgressBar, VirtualTable
    ├── lib/                      # cn, formatCellValue, filterRowsByQuery, debounce
    └── config/                   # NAV_ITEMS и источник данных (ImportSource)
```

### Алиасы путей

Для каждого слоя настроен собственный алиас (`vite.config.ts` + `tsconfig.json`),
поэтому импорты не зависят от вложенности файла. Общий `@/*` указывает на `src/*`.

| Алиас       | Путь           | Пример импорта                                          |
| ----------- | -------------- | ------------------------------------------------------- |
| `@app`      | `src/app`      | `import { App } from '@app/App'`                        |
| `@pages`    | `src/pages`    | `import { HomePage } from '@pages/home'`                |
| `@widgets`  | `src/widgets`  | `import { Sidebar } from '@widgets/sidebar'`            |
| `@features` | `src/features` | `import { processPhotos } from '@features/json-import'` |
| `@shared`   | `src/shared`   | `import { Button } from '@shared/ui'`                   |
| `@`         | `src`          | `import { cn } from '@/shared/lib'`                     |

## С чего начать

- Layout и переключение страниц — [`src/app/App.tsx`](src/app/App.tsx)
- Redux store и типизированные хуки — [`src/app/store`](src/app/store)
- Пункты навигации — [`src/shared/config/navigation.ts`](src/shared/config/navigation.ts)
- Источник данных — [`src/shared/config/api.ts`](src/shared/config/api.ts)
- API и кэш (RTK Query, URL как аргумент) — [`src/features/json-import/api/importApi.ts`](src/features/json-import/api/importApi.ts)
- Состояние и пошаговая обработка (slice + thunk) — [`src/features/json-import/model/jsonImportSlice.ts`](src/features/json-import/model/jsonImportSlice.ts)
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
