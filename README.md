# skyservice-ui-elements

UI-бібліотека для Skyservice — набір веб-компонентів та JS-модулів, що підключаються до будь-якого фронтенд-проєкту незалежно від фреймворку.

**Поточна версія:** `0.0.8`  
**Пакет:** `skyservice-ui-elements`

---

## Зміст

- [Архітектура проєкту](#архітектура-проєкту)
- [Глобальна інфраструктура](#глобальна-інфраструктура)
  - [globalStore](#globalstore)
  - [icons](#icons)
  - [SvgIcon](#svgicon)
  - [createWebComponent](#createwebcomponent)
  - [createEmit](#createemit)
  - [Інтерфейси та типи](#інтерфейси-та-типи)
- [Build](#build)
- [Як додати нову логіку](#як-додати-нову-логіку)
  - [Новий веб-компонент](#новий-веб-компонент)
  - [Новий JS-модуль](#новий-js-модуль)
  - [Нова іконка](#нова-іконка)
- [Експорт та імпорт у зовнішньому проєкті](#експорт-та-імпорт-у-зовнішньому-проєкті)
  - [Встановлення](#встановлення)
  - [Через Git (semver-тег)](#через-git-semver-тег--рекомендований-спосіб)
  - [Через npm link (локальна розробка)](#через-npm-link-локальна-розробка)
  - [Що імпортується](#що-імпортується)
- [Веб-компонент `<sky-toast-notification>`](#веб-компонент-sky-toast-notification)
  - [Реєстрація](#реєстрація)
  - [HTML-атрибути (props)](#html-атрибути-props)
  - [Виклик сповіщень через notify](#виклик-сповіщень-через-notify)
  - [Типи сповіщень](#типи-сповіщень)
  - [API notify](#api-notify)
  - [Повернені значення](#повернені-значення)
  - [NotifyConfig — повна структура](#notifyconfig--повна-структура)
  - [Приклади використання](#приклади-використання)
- [Кілька екземплярів на сторінці](#кілька-екземплярів-на-сторінці)
- [Release](#release)

---

## Архітектура проєкту

```
src/
├── webComponents.ts          ← точка входу для веб-компонентів (→ dist/skyservice-ui-elements.js)
├── modulesCreator.ts         ← точка входу для JS-модулів    (→ dist/skyservice-modules-elements.js)
│
├── globalStores/
│   ├── globalStore.ts        ← спільний Pinia-стор для всіх WC
│   ├── icons.ts              ← сховище SVG-іконок
│   └── langs.ts              ← сховище перекладів (зарезервоване місце)
│
├── globalUtils/
│   ├── createWebComponent.ts ← фабрика для реєстрації Custom Elements
│   └── createEmit.ts         ← утиліти для emit-ів назовні з WC
│
├── globalInterfaces/
│   └── interfaces.ts         ← реекспортує всі глобальні інтерфейси
│       └── modules/
│           └── storeInterface.ts
│
├── components/
│   └── SvgIcon.vue           ← глобальний компонент відображення SVG
│
└── web-components/
    └── notification/         ← веб-компонент сповіщень
        ├── index.ts
        ├── App.vue
        ├── const/notifyConst.ts
        ├── types/notifyTypes.ts
        ├── modules/notify.ts
        ├── stores/notificationStore.ts
        └── components/CustomNotification.vue
```

Два незалежні бандли після збірки:

| Import path | Dist-файл | Призначення |
|---|---|---|
| `skyservice-ui-elements` | `dist/skyservice-ui-elements.js` | Реєстрація Custom Elements у DOM |
| `skyservice-ui-elements/modules` | `dist/skyservice-modules-elements.js` | JS API (notify, globalStore тощо) |

> **Чому два entry?** Web Components несуть з собою CSS і реєструють HTML-теги. Модулі — це чистий JS-код, що викликається програмно. Розділення дозволяє імпортувати лише те, що потрібно.

---

## Глобальна інфраструктура

### globalStore

**Файл:** [src/globalStores/globalStore.ts](src/globalStores/globalStore.ts)

Спільний Pinia-стор (`'global'`), що живе в `window.__sharedPinia__`. Це дозволяє кільком екземплярам веб-компонентів на одній сторінці ділитися одним стором — навіть якщо вони завантажені з різних бандлів.

```ts
import globalStore, { getSharedPinia } from '@/globalStores/globalStore'

getSharedPinia()           // ініціалізує або повертає window.__sharedPinia__
const store = globalStore()
```

**State:**

| Поле | Тип | Опис |
|---|---|---|
| `activeToastInstance` | `Map<string, any>` | Всі активні toast-екземпляри за їх id |

**Actions:**

| Метод | Параметри | Опис |
|---|---|---|
| `registerToastInstance(id, toast)` | `id: string`, `toast: any` | Реєструє новий toast-екземпляр |
| `unregisterToastInstance(id)` | `id: string` | Видаляє toast-екземпляр при анмаунті WC |

---

### icons

**Файл:** [src/globalStores/icons.ts](src/globalStores/icons.ts)

Статичне сховище SVG-іконок у форматі `{ viewBox: string, path: string[] }`. Використовується компонентом `SvgIcon`.

**Доступні іконки:**

| Ключ | Призначення |
|---|---|
| `info` | Інформація (синя) |
| `success` | Успіх (зелена) |
| `error` | Помилка (червона) |
| `warning` | Попередження (помаранчева) |
| `loader` | Завантаження — анімована |
| `close` | Закрити (хрестик) |

---

### SvgIcon

**Файл:** [src/components/SvgIcon.vue](src/components/SvgIcon.vue)

Vue-компонент для відображення SVG-іконок зі сховища `icons.ts`. Рендерить `<svg>` з масиву `path`.

**Props:**

| Prop | Тип | Default | Опис |
|---|---|---|---|
| `iconName` | `string` | обов'язковий | Ключ іконки зі сховища |
| `width` | `string` | `'20px'` | Ширина |
| `height` | `string` | `'20px'` | Висота |
| `fill` | `string` | `'none'` | Колір заливки |
| `iconClass` | `string` | `''` | Додатковий CSS-клас |

```vue
<SvgIcon iconName="success" width="24" height="24" fill="#fff" />
```

---

### createWebComponent

**Файл:** [src/globalUtils/createWebComponent.ts](src/globalUtils/createWebComponent.ts)

Фабрична функція для створення та реєстрації Vue-компонента як Custom Element.

```ts
createWebComponent({
  name: 'sky-my-element',       // тег за замовчуванням
  App: MyApp,                   // кореневий Vue-компонент
  autoRegister?: false,         // реєструвати одразу при імпорті (default: false)
  useLocalStore?: () => any,    // локальний Pinia-стор компонента
  exposeExtra?: (localStore, globalStore) => Record<string, any>, // публічне API елемента
})
```

**Повертає** клас Custom Element з методом `.register(tagName?)`.

Особливості:
- `shadowRoot: false` — компонент рендериться в light DOM, тому CSS доступний глобально
- Автоматично коерсує HTML-атрибути: `"true"/"false"` → `Boolean`, `"42"` → `Number`
- Повторний виклик `.register()` ігнорується, якщо тег вже зареєстрований

---

### createEmit

**Файл:** [src/globalUtils/createEmit.ts](src/globalUtils/createEmit.ts)

Утиліта для відправлення подій з веб-компонента назовні через `CustomEvent`.

```ts
import { createEmit } from '@/globalUtils/createEmit'

// Всередині WC:
createEmit(appId, 'save', { id: 1 })

// Хост-застосунок слухає:
document.getElementById('my-element').addEventListener('save', (e) => {
  console.log(e.detail) // { id: 1 }
})
```

Подія має `bubbles: true, composed: true` — спливає крізь Shadow DOM, якщо він є.

---

### Інтерфейси та типи

**Файл:** [src/globalInterfaces/interfaces.ts](src/globalInterfaces/interfaces.ts)

| Інтерфейс | Тип | Опис |
|---|---|---|
| `StoreIconsInterface` | `{ viewBox: string; path: string[] }` | Формат іконки у сховищі |

---

## Build

```bash
npm run build
```

Vite збирає **два бандли послідовно**:

1. **`dist/skyservice-ui-elements.{js,cjs}`** — веб-компоненти  
2. **`dist/skyservice-modules-elements.{js,cjs}`** — JS-модулі  
   (запускається автоматично після першого через Vite-плагін `build-modules-entry`)

Після білду автоматично оновлюється папка **`modules/`** в корені — сумісна директорія для Webpack 4, який не підтримує поле `exports` у `package.json`.

**Результат:**

```
dist/
├── skyservice-ui-elements.js          ← ESM веб-компоненти
├── skyservice-ui-elements.cjs         ← CJS веб-компоненти
├── skyservice-ui-elements.d.ts        ← TypeScript-типи
├── skyservice-modules-elements.js     ← ESM модулі
├── skyservice-modules-elements.cjs    ← CJS модулі
└── skyservice-modules-elements.d.ts   ← TypeScript-типи

modules/
├── index.js       ← реекспорт dist для Webpack 4
├── index.cjs
├── index.d.ts
└── package.json
```

CSS автоматично інжектується в JS — окремого `.css`-файлу немає та не потрібно.

---

## Як додати нову логіку

### Новий веб-компонент

1. Створи директорію `src/web-components/<назва>/`
2. Додай `App.vue` — кореневий Vue-компонент
3. Додай `index.ts`:

```ts
// src/web-components/my-element/index.ts
import App from './App.vue'
import { createWebComponent } from '@/globalUtils/createWebComponent'

export const MyElement = createWebComponent({
  name: 'sky-my-element',
  App,
})
```

4. Зареєструй у точці входу [src/webComponents.ts](src/webComponents.ts):

```ts
export { MyElement } from './web-components/my-element/index'
```

5. Запусти `npm run build`.

---

### Новий JS-модуль

1. Реалізуй логіку в `src/web-components/<назва>/modules/myFeature.ts`
2. Додай експорт у [src/modulesCreator.ts](src/modulesCreator.ts):

```ts
import { myFeature } from './web-components/my-element/modules/myFeature'

export const myElementModule = { myFeature }
```

3. Запусти `npm run build`.

---

### Нова іконка

Додай новий ключ у [src/globalStores/icons.ts](src/globalStores/icons.ts):

```ts
myIcon: {
  viewBox: '0 0 24 24',
  path: ['<svg-path-data>'],
}
```

Після цього іконка доступна через `<SvgIcon iconName="myIcon" />`.

---

## Експорт та імпорт у зовнішньому проєкті

### Встановлення

### Через Git (semver-тег) — рекомендований спосіб

У `package.json` цільового проєкту:

```json
"skyservice-ui-elements": "git+https://login:pass@git.skyservice.pro/skyservice/nodejs/sky-service-ui-components.git#semver:0.0.8"
```

Після зміни встановити:

```bash
npm install
```

| Мета | Запис |
|---|---|
| Стабільна версія (production) | `#semver:0.0.8` |
| Тестова версія (перед релізом) | `#semver:test` |

### Через npm link (локальна розробка)

```bash
# У папці бібліотеки
npm run build
npm link

# У папці цільового проєкту
npm link skyservice-ui-elements
```

---

### Що імпортується

#### З основного entry

```ts
import { NotificationElement } from 'skyservice-ui-elements'
```

| Експорт | Тип | Опис |
|---|---|---|
| `NotificationElement` | Custom Element class | Клас веб-компонента `<sky-toast-notification>` |

#### З `/modules` entry

```ts
import { notificationModule, globalStore } from 'skyservice-ui-elements/modules'
```

| Експорт | Тип | Опис |
|---|---|---|
| `notificationModule` | `{ notify }` | JS API для виклику сповіщень |
| `globalStore` | Pinia store factory | Внутрішній стор (для розширених сценаріїв) |

---

## Веб-компонент `<sky-toast-notification>`

Компонент сповіщень складається з двох частин:
- **Web Component** `<sky-toast-notification>` — монтується на сторінку та створює DOM-контейнер для тостів
- **`notify`** — JS API для виклику тостів програмно з будь-якого місця коду

### Реєстрація

Виконати **один раз** при старті застосунку (`main.ts` або `index.ts`):

```ts
import { NotificationElement } from 'skyservice-ui-elements'

NotificationElement.register()
// або з кастомною назвою тегу:
NotificationElement.register('my-toast')
```

**Vue 3** — щоб Vue не скаржився на невідомий тег, у `vite.config.ts`:

```ts
vue({
  template: {
    compilerOptions: {
      isCustomElement: tag => tag.includes('-')
    }
  }
})
```

Після реєстрації розмісти тег у кореневому компоненті. Достатньо **одного тегу** на застосунок:

```html
<sky-toast-notification />
```

---

### HTML-атрибути (props)

| Атрибут | Тип | Default | Опис |
|---|---|---|---|
| `element-id` | `string` | `''` (auto UUID) | Унікальний ID екземпляра. Потрібен якщо на сторінці кілька тегів |
| `newest-on-top` | `boolean` | `true` | Нові сповіщення з'являються зверху |
| `max-toasts` | `number` | `5` | Максимальна кількість одночасно видимих сповіщень |
| `transition` | `string` | `'Vue-Toastification__fade'` | CSS-анімація появи |
| `custom-class` | `string` | `''` | Додатковий CSS-клас для контейнера тостів |

```html
<sky-toast-notification
  element-id="main"
  newest-on-top="true"
  max-toasts="5"
  transition="Vue-Toastification__fade"
  custom-class="my-custom-class"
/>
```

---

### Виклик сповіщень через notify

```ts
import { notificationModule } from 'skyservice-ui-elements/modules'

const { notify } = notificationModule

notify.success({ toastData: { title: 'Збережено!' } })
notify.error({ toastData: { title: 'Помилка', description: 'Щось пішло не так' } })
```

---

### Типи сповіщень

| Метод | Колір іконки | Іконка | Анімація | Автозакриття |
|---|---|---|---|---|
| `notify.success()` | `#39B362` (зелений) | success | ні | так (4 с) |
| `notify.error()` | `#FE7066` (червоний) | error | ні | так (4 с) |
| `notify.warning()` | `#FFA26B` (помаранчевий) | warning | ні | так (4 с) |
| `notify.info()` | `#00A5FF` (блакитний) | info | ні | так (4 с) |
| `notify.loading()` | `#5A5A5A` (сірий) | loader | обертання | **ні** |
| `notify.default()` | без іконки | — | ні | так (4 с) |

> `notify.loading()` завжди ігнорує `duration` — тост залишається на екрані до ручного закриття.

---

### API notify

**Методи показу** — приймають `NotifyConfig`:

```ts
notify.success(config: NotifyConfig)  => Promise<string | number | null>
notify.error(config: NotifyConfig)    => Promise<string | number | null>
notify.warning(config: NotifyConfig)  => Promise<string | number | null>
notify.info(config: NotifyConfig)     => Promise<string | number | null>
notify.loading(config: NotifyConfig)  => Promise<string | number | null>
notify.default(config: NotifyConfig)  => Promise<string | number | null>
```

**Метод закриття:**

```ts
notify.dismiss(toastId: string | number, elementId?: string) => Promise<void>
```

`elementId` потрібен лише якщо на сторінці кілька тегів `<sky-toast-notification>`.

---

### Повернені значення

Кожен метод показу повертає `Promise<string | number | null>`:

| Значення | Коли |
|---|---|
| `string` або `number` | Успішно показаний тост — це його унікальний ID |
| `null` | WC не знайдений або ще не ініціалізований |

ID тоста використовується для програматичного закриття через `notify.dismiss(toastId)`.

```ts
const toastId = await notify.loading({ toastData: { title: 'Зберігається...' } })

await saveData()

if (toastId !== null) {
  notify.dismiss(toastId)
}
notify.success({ toastData: { title: 'Збережено!' } })
```

---

### NotifyConfig — повна структура

```ts
type NotifyConfig = {
  // Якщо на сторінці кілька тегів <sky-toast-notification> — вказати element-id потрібного.
  // Якщо тег один — не потрібно.
  elementId?: string

  toastData?: {
    title?: string           // заголовок (жирний текст)
    description?: string     // опис під заголовком
    useCloseButton?: boolean // показувати кнопку X (default: true)
    onClose?: () => void     // коллбек при закритті через кнопку X
  }

  toastOptions?: {
    duration?: number | false  // мс або false — не закривати (default: 4000)
    position?: ToastPosition   // позиція (default: 'bottom-right')
    closeOnClick?: boolean     // закрити при кліку на тіло (default: true)
    pauseOnHover?: boolean     // зупиняти таймер при наведенні (default: false)
    draggable?: boolean        // дозволяти перетягування (default: true)
    hideProgressBar?: boolean  // приховати прогрес-бар (default: true)
  }

  toastAdditionalInfo?: {
    leftBtn?: {
      buttonText: string
      buttonAction: (ctx: { close: () => void }) => void
    }
    rightBtn?: {
      buttonText: string
      buttonAction: (ctx: { close: () => void }) => void
    }
  }
}
```

**Доступні позиції (`ToastPosition`):**

```
'top-left'     | 'top-center'     | 'top-right'
'bottom-left'  | 'bottom-center'  | 'bottom-right'
```

---

### Приклади використання

#### Базове сповіщення

```ts
notify.success({
  toastData: { title: 'Успішно збережено' }
})
```

#### З описом та колбеком на закриття

```ts
notify.error({
  toastData: {
    title: 'Помилка завантаження',
    description: 'Перевірте з\'єднання з інтернетом',
    onClose: () => console.log('Тост закрито'),
  }
})
```

#### З кнопками дій

```ts
notify.warning({
  toastData: {
    title: 'Видалити запис?',
    useCloseButton: false,
  },
  toastAdditionalInfo: {
    leftBtn: {
      buttonText: 'Скасувати',
      buttonAction: ({ close }) => close(),
    },
    rightBtn: {
      buttonText: 'Видалити',
      buttonAction: ({ close }) => {
        deleteItem()
        close()
      },
    },
  },
})
```

#### Loading → dismiss (патерн асинхронної операції)

```ts
const loadingId = await notify.loading({
  toastData: {
    title: 'Збереження...',
    useCloseButton: false,
  },
  toastOptions: { duration: false },
})

try {
  await saveData()
  if (loadingId !== null) notify.dismiss(loadingId)
  notify.success({ toastData: { title: 'Збережено!' } })
} catch {
  if (loadingId !== null) notify.dismiss(loadingId)
  notify.error({ toastData: { title: 'Помилка збереження' } })
}
```

#### Тост без автозакриття

```ts
notify.info({
  toastData: { title: 'Важливе повідомлення' },
  toastOptions: { duration: false },
})
```

#### Кастомна позиція та тривалість

```ts
notify.info({
  toastData: { title: 'Нове повідомлення' },
  toastOptions: {
    position: 'top-center',
    duration: 6000,
    pauseOnHover: true,
  },
})
```

#### Vue 3 — повний приклад підключення

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import { NotificationElement } from 'skyservice-ui-elements'

NotificationElement.register()
createApp(App).mount('#app')
```

```html
<!-- App.vue -->
<template>
  <RouterView />
  <sky-toast-notification />
</template>
```

```ts
// AnyComponent.vue
import { notificationModule } from 'skyservice-ui-elements/modules'
const { notify } = notificationModule

function onSave() {
  notify.success({ toastData: { title: 'Збережено!' } })
}
```

#### React — підключення

```tsx
// index.tsx
import { NotificationElement } from 'skyservice-ui-elements'
NotificationElement.register()
```

```tsx
// App.tsx
export default function App() {
  return (
    <>
      <Router />
      <sky-toast-notification />
    </>
  )
}
```

```ts
// anyComponent.ts
import { notificationModule } from 'skyservice-ui-elements/modules'
const { notify } = notificationModule

notify.error({ toastData: { title: 'Помилка!' } })
```

#### Vanilla JS (без фреймворку)

```html
<script type="module">
  import { NotificationElement } from 'skyservice-ui-elements'
  import { notificationModule } from 'skyservice-ui-elements/modules'

  NotificationElement.register()
  document.body.insertAdjacentHTML('beforeend', '<sky-toast-notification></sky-toast-notification>')

  const { notify } = notificationModule

  document.getElementById('btn').addEventListener('click', () => {
    notify.success({ toastData: { title: 'Клік!' } })
  })
</script>
```

---

## Кілька екземплярів на сторінці

Якщо потрібно кілька незалежних контейнерів (наприклад, різні зони екрану):

```html
<sky-toast-notification element-id="top" />
<sky-toast-notification element-id="sidebar" newest-on-top="false" max-toasts="3" />
```

```ts
notify.success({
  elementId: 'top',
  toastData: { title: 'Верхнє сповіщення' },
})

notify.error({
  elementId: 'sidebar',
  toastData: { title: 'Бічне сповіщення' },
})
```

> Якщо `elementId` не вказано і тег **один** — він використовується автоматично.  
> Якщо тегів **кілька** і `elementId` не вказано — у консоль виводиться помилка.

---

## Release

### Релізний скрипт

```bash
npm run build
npm run release
```

Скрипт [scripts/release.cjs](scripts/release.cjs) автоматично:
1. Читає поточну версію з `package.json`
2. Інкрементує patch-версію (якщо `patch < 9`) або minor
3. Оновлює `package.json`
4. Створює git-коміт і тег
5. Очищає старі теги (залишає останні 10)
6. Пушить коміт і тег до поточної гілки

```bash
# Залишити більше тегів (наприклад, 20)
npm run release 20
```

### Тестовий реліз

```bash
npm run release-test
```

Теги позначаються суфіксом `test` і не потрапляють до списку production-тегів.

### Видалити всі теги

```bash
npm run delete-tags
```
