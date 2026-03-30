# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

    ```bash
    yarn
    ```

2. Start the app

    ```bash
    npx expo start
    ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Архитектура и структура приложения

### Архитектура приложения берет идеи из FSD и чистой архитектуры. А именно идеи разделения логики (и UI и бизнес) на слои, которые будет удобно поддерживать. Эта архитектура будет своими правилами ограничивать разработчика, но это во благо скалируемости кода

### На стадии MVP проекта можно опустить разделение логики на сущности entities (кроме стора, стор все-таки лучше держать сразу отдельно), пропустить также слой features и использовать клиентский стор(zustabd) и серверный стор(tanstack-qeury) напрямую в экранах. Но нужно понимать, когда это уже начинает "попахивать" и тогда логику нужно делить и распределять на соотв слои.

- src/app - директория только с логикой роутинга на expo router. Тк expo router считает любой файл кроме \_layout роутом, то нам нужно выделить отдельную директорию, где будут храниться экраны.
- src/screen-modules - директирия для экранов приложения с первичным разделениям по "модулям". Мы сами выдиляем модули. Для меня удобно выделить такие как: auth (экраны авторизации). assets, user-profile - стеки в tab bar навигации.
- src/entities - бизнес сущности приложения. На данный момент это авторизация и assets как пример. Каждая сущность может иметь/не иметь репозиторий, может иметь/не иметь стор, должна иметь сервис.
    - репозиторий: отвечает за серверный стейт. В данном приложении это tanstack router. Но в целом может быть редакс, но тогда он должен отвечать и за серверный и клиентский стейт.
    - стор: отвечает за клиентский стект. В данном приложении это zustand.
    - сервис: отвечает за логику внутри фичи, которая использует клиентский и/или серверный стект. (например сделать запрос на бекенд и затем обновить стор)
    - ! Entities не могут импортировать код других entities. Это одно из ограничений, введеные в архитектуру и которые контролируются eslint. Если нужно сделать логику, которая бы использовала код из 2х и более entities, то эта логика должна быть помещена в src/features/some-feature.
    - ! Код из entity можеn быть заимпорчен только через файл-агрегатор - entities/entitity-name/index. Запрещено импортить код из сервиса, стора или репозитория напрямую. Это правило контролирует eslint.
- src/features - можно думать о фиче как о каком-то use-case приложения или логике в экране, которая требует использования код из одной или нескольких entities. На стадии MVP проекта я бы советовал писать код напрямую в экранах src/screen-modules. Но по мере развития проекта я бы советовал начать выносить код именно в фичи.
- src/shared - тут располагаются все реюзабельные сущности, которые не содержат бизнес логики, но необходимы как детали лего для сборки фичей и бизнес логики приложения.
    - assets - изображения и остальная графика/статика.
    - constants - константы
    - contexts - кастомные контексты
    - hooks - хуки-хелперы без бизнес логики
    - query-options - отдельно вынесенные query options для tanstack query
    - services - НЕ бизнес, а обычные сервисы. Бизнес логика расположена в entities, features.
    - types - типы
    - utils - реюзабельные утилиты
    - UI - реюзабельные ui компоненты.

## Ограничение импортов через eslint.

Архитектура enforced через кастомное ESLint правило `local/layer-imports`. Оно проверяет каждый импорт и запрещает нарушения слоёв. Ниже — правила для каждого слоя.

### `src/shared`

- ✅ Можно импортировать: npm пакеты, другие файлы из `src/shared`
- ❌ Нельзя импортировать: `entities`, `features`, `app`

### `src/entities`

- ✅ Можно импортировать: npm пакеты, `src/shared`, файлы внутри **той же** entity
- ❌ Нельзя импортировать: другие `entities`, `features`, `app`

> Если нужна логика, объединяющая несколько entities — выноси её в `src/features`.

### `src/features`

- ✅ Можно импортировать: npm пакеты, `src/shared`, публичный barrel(файл-сборщик / агрегатор модулей) любой entity (`entities/*/index`)
- ❌ Нельзя импортировать: внутренние файлы entity (не через index), `app`

### Порядок импортов (`import/order`)

ESLint также enforces порядок импортов внутри файла:

1. Встроенные модули Node + npm пакеты
2. Внутренние пути (`src/**`)
3. Компоненты (`components/**`)
4. Относительные импорты (`./`, `../`)

Между группами обязателен пустой отступ.
