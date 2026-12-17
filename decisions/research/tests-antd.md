# Тестовая стратегия Ant Design → адаптация для дизайн-системы Eve на $mol

Исследование выполнено по master-ветке `github.com/ant-design/ant-design` (декабрь 2026).
Все файлы/пути ниже — реальные, проверены по содержимому репозитория.

---

## 1. Схема инфраструктуры

### 1.1 Чем гоняют

| Контур | Раннер / config | Что проверяет |
|---|---|---|
| Основные юнит-тесты | **Jest 30** + jsdom, config `.jest.ts` (`npm test`) | всё в `components/**/__tests__` |
| SSR / node | `.jest.node.ts` (`npm run test:node`, `testEnvironment: 'node'`) | `components/__tests__/node.test.tsx` — renderToString каждого демо не бросает ошибок |
| Визуальные снапшоты | `.jest.image.ts` (`npm run test:image`) — **jest-puppeteer** + скриншоты | `image.test.ts` каждого компонента |
| Сайт/документация | `.jest.site.ts` (`npm run test:site`) | `check-site.ts`, node-окружение |
| Бандл-контракты | `tests/dekko/*` (`npm run test:dekko`) — статический анализ выходных файлов | dist / exports / lib-es / style / "use client" |
| Кросс-раннер | `npm run test:vitest` (vitest run) | те же тесты вторым раннером (страховка от привязки к Jest API) |
| Размер | `npm run size-limit` (`.size-limit.ts`) | бюджет размера бандла |
| Типы | `npm run tsc` + `npm run tsc:old` (tsconfig-old-react.json) | контракты типов, в т.ч. на старых типах React |

Про **rc-test**: это jest-обёртка экосистемы react-component (bin `rc-test`: jest 29 + @testing-library/react + babel-preset-umi), ей гоняют тесты **rc-select/rc-table/…**, где живёт нижнеуровневое поведение (клавиатура, попапы). В самом antd rc-test **не** используется: там голый Jest с препроцессорами `@ant-design/tools/lib/jest/codePreprocessor` (TS/TSX), `demoPreprocessor` (рендер `.md`-демо как модулей), `imagePreprocessor`.

### 1.2 CI-конвейер `scripts/test-all.sh` (`npm run test:all`)

Последовательно (каждый шаг можно `--skip-*`):
1. `check-version-md` — валидация changelog;
2. `npm run lint` (eslint + biome + remark + `lint:changelog` + `lint:design-md` + `tsc`);
3. сборка `npm run dist` и `npm run compile` (es/lib);
4. **dekko**-тесты бандла: `tests/dekko/dist.test.ts`, `tests/dekko/lib-es.test.ts`;
5. **полный прогон тестов против собранных бандлов**: `LIB_DIR=dist npm test`, `LIB_DIR=dist-min`, `LIB_DIR=es`, `LIB_DIR=lib` — т.е. те же тесты гоняются против исходников и против каждой сборки;
6. основной `npm test`;
7. `npm run test:node` (SSR).

Механика `LIB_DIR`: в `tests/setupAfterEnv.ts` через `jest.mock('antd', …)` библиотека подменяется на `../dist/antd` / `../es` / `../lib`, а `getTestRegex` из `.jest.ts` для бандлов оставляет только `demo.test`/`dist.test` (снапшоты демо как контракт сборки).

### 1.3 `tests/` — общие утилиты (ключевое место!)

```
tests/
  setup.ts            # jsdom-полифиллы и моки окружения
  setupAfterEnv.ts    # jest-dom + snapshot-сериализаторы + подмена бандла по LIB_DIR
  utils.tsx           # render (StrictMode), renderHook, sleep, waitFakeTimer, triggerResize, MockDate
  domSequencer.mjs    # свой TestSequencer: балансировка CI-шардов по оценке длительностей
  shared/             # переиспользуемые наборы сценариев (см. ниже)
  __mocks__/, __snapshots__/
  dekko/              # контракты бандла: dist / exports / lib-es / style / use-client
  dist.test.tsx       # UMD: экспорты == исходному entry, версия пакета, стабильность hook order после минификации
```

`tests/shared/` — «лего» тестов:

| Утилита | Что делает |
|---|---|
| `demoTest.tsx` → `demoTest(component)` | берёт `glob('components/<c>/demo/*.tsx')` и рендерит **каждое** демо, снапшотя HTML `renderToString` (SSR = контракт демо), плюс снапшот *сообщений console.error* (warning-контракт), плюс проверка kebab-case имени компонента, плюс автоподключение `rootPropsTest` |
| `demoTest.tsx` → `extendTest(component)` | то же, но демо рендерится в jsdom с `TriggerMockContext { popupVisible: true }` — все оверлеи принудительно открыты (снапшот попап-контента) |
| `demoTest.tsx` → `semanticDemoTest` | демо из `_semantic*.tsx` с пост-обработкой (клики кнопок `createPostFn(['…'])`) |
| `imageTest.tsx` → `imageDemoTest(component)` | puppeteer-скриншоты каждого демо в темах **default/dark/compact** (+ `mobile`), fonts.ready + 2×raf перед скриншотом, полная страница с предупреждением при высоте > 4096px; PNG складываются в `imageSnapshots/` |
| `accessibilityTest.tsx` → `accessibilityDemoTest` и `accessibilityTest(Component)` | **jest-axe** по каждому демо (опц. `disabledRules`), axe выполняется строго последовательно (своя очередь), ResizeObserver и fetch замоканы, таймаут 50s |
| `mountTest.tsx` | mount → rerender → unmount без ошибок |
| `focusTest.tsx` | focus()/blur()/autoFocus: колбэки onFocus/onBlur, `toHaveFocus`; умеет `refFocus` (через ref методы) |
| `rootPropsTest.tsx` | прокидывание `rootClassName`/`rootStyle`/`data-*`/`aria-*` к корню (включая порталы: `open: true` + `TriggerMockContext`) |
| `allowClearTest.tsx` | матрица очистки поля: disabled, локализованная метка, кастомная иконка, merge полей `allowClear` |
| `maskTest.ts` | поведение маски (input-mask) по `it.each(cases)` |
| `rtlTest.tsx` | рендер в RTL не падает и размечен правильно |
| `semanticStylePriority.ts` | приоритет inline-стилей/классов семантических частей (`classNames`/`styles`) |
| `demoTestContext.ts` | `TriggerMockContext` — принудительное открытие Trigger-оверлеев |

`tests/utils.tsx` — тонкости: `render` обёрнут в `StrictMode` (двойной рендер ловит баги), `pureRender` — без StrictMode (тесты счётчиков мемоизации), `waitFakeTimer(advance, times)` — прокрутка фейковых таймеров, `waitFakeTimer19` — обход act-warning React 19, `triggerResize` — инъекция resize через `getBoundingClientRect` + колбэки ResizeObserver, `setMockDate/resetMockDate` (MockDate, дефолтная дата фиксирует снапшоты).

`tests/setup.ts` — моки, без которых jsdom падает: `matchMedia`, `ResizeObserver`, `scrollIntoView`, `resizeTo/scrollTo`, `AnimationEvent/TransitionEvent = Event`, `TextEncoder/Decoder`, `MessageChannel`, `requestAnimationFrame`, **мок `getComputedStyle` для псевдоэлементов** (возвращает объект с дефолтными значениями — в jsdom нет псевдоэлементов), **мок `react.useId` → `'test-id'`** (стабильные id в снапшотах), фильтрация шумных React-варнингов в `console.error`.

`tests/setupAfterEnv.ts` — два кастомных **snapshot-сериализатора**: (1) для DOM чистит различия React 17/18/19 (`value=""` у checkbox/radio, пустые text-ноды, `data-reactroot`, мусорные id DnD) и печатает через `pretty-format` DOM-плагины; (2) для объектов `{ type:'demo', html }` — нормализует `innerHTML` демо. Также глобально выключает хеширование cssinjs (`defaultConfig.hashed = false`) для стабильных снапшот-классов.

### 1.4 Масштаб (по данным git tree master)

- **673** реальных тест-файла в `components/**/__tests__/` (+ 375 snapshot-файлов, ~45 МБ), **76** компонентов с `__tests__`;
- **1185** демо-файлов — демо и есть основной корпус тестовых данных;
- стандартный набор файлов на компонент (по популярности): `demo-extend.test.ts` ×70, `a11y.test.ts` ×69, `image.test.ts` ×67, `index.test.tsx` ×61, `demo-semantic.test.tsx` ×60, `semantic.test.tsx` ×59, `demo.test.ts(x)` ×71, `type.test.tsx` ×23;
- размеры характерных сьютов: Button index ~26 КБ (~55 `it`), Select index ~30 КБ, Form index **~99 КБ (~200 `it`)**, Table.filter **97 `it`**, Table.rowSelection **86 `it`**, Table.sorter 42, Table.pagination 38, Table.expand 12;
- шардирование: `tests/domSequencer.mjs` — свой `@jest/test-sequencer` с табличкой оценок длительностей медленных сьютов (например `components/locale/... 183s`, пул `.../useZIndex.test.tsx 148s`), раскладка longest-processing-time по шардам одинакова на всех раннерах.

---

## 2. Шаблон тестов компонента (наборы сценариев по категориям)

### 2.0 Базовый слой — обязателен для любого компонента

1. **Demo-контракт**: `demo.test` (SSR-снапшот каждого демо + снапшот warnings), `demo-extend.test` (снапшот с открытыми попапами), `demo-semantic.test`.
2. **A11y**: `a11y.test` — axe по каждому демо (+ ручные aria-проверки, см. Select/Form ниже).
3. **Изображения**: `image.test` — скриншоты в 3 темах.
4. **mount/unmount** без ошибок (`mountTest`).
5. **Root-props**: `rootClassName`/`rootStyle`/`data-*`/`aria-*` доходят до корня/портала (`rootPropsTest`).
6. **RTL** (`rtlTest`).
7. **Имя**: `kebabCase(displayName) === папка компонента`.
8. **Приоритет prop > ConfigProvider-контекст** (матрица «prop / context / prop+context» через `it.each`).
9. **Warning/deprecation-контракт**: `resetWarned()` + `jest.spyOn(console,'error')` → точное сообщение.
10. **Типы**: `type.test.tsx` — JSX/дженерики компилируются (см. §5), `semantic.test.tsx` — классы/стили `classNames={root|icon|…}`.
11. **Edge-контент**: пустые дети, `null`/`undefined`/`0`/`false` как контент, дети-фрагменты, HOC.
12. **Снапшоты** точечные (для иконок/стилей), не вместо поведенческих тестов.

Реальный пример (Button, warning-контракт):
```tsx
it('should warning when pass type=link and ghost=true', () => {
  resetWarned();
  const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<Button type="link" ghost />);
  expect(warnSpy).toHaveBeenCalledWith(
    "Warning: [antd: Button] `link` or `text` button can't be a `ghost` button.",
  );
  warnSpy.mockRestore();
});
```

### 2.1 Surface / кнопка (Button, Tag, Badge…)

Чек-лист по Button (`components/button/__tests__/index.test.tsx`, ~55 тестов):
- рендер вариантов: `type`/`variant`/`size`/`shape`/preset-цвета + дефолты цветов;
- **disabled**: не кликается (`onClick` не вызывается), не редиректит по `href`, `tabIndex` уважается, `class .ant-btn-disabled` при `href`, превент событий детей;
- **loading**: мгновенный / с `delay` (fake timers: 999ms — нет, +1ms — да), сброс при `loading→false` во время задержки, смена delay-значения, «loading не кликаем», `loading={{delay:0}}`, кастомная иконка загрузки из prop и из контекста (приоритет prop);
- иконки: `iconPlacement` vs deprecated `iconPosition` (проверяют и **депрекейшн-варнинг**), `classNames={{icon}}`/`styles={{icon}}`;
- контент: автоматический пробел между 2 китайскими иероглифами (и его отсутствие для link/text), пустая кнопка, `{0}`/`{false}`, фрагменты, merge текста;
- `autoFocus`, `onClick` для `<button>` и `<a>`, статические поля (`__ANT_BUTTON`);
- ConfigProvider: `variant`, `shape`, `loadingIcon` (приоритет над prop), `solidTextColor` при смене темы;
- спец-файлы: `wave.test.tsx` (анимация-волна), `delay-timer.test.tsx`, `variant.test.tsx`, `semantic.test.tsx`.

### 2.2 Поле ввода (Input, Select, InputNumber…)

По Select (`components/select/__tests__/index.test.tsx`, ~30 КБ + `a11y.test.tsx`):
- **состояния контента**: `notFoundContent` по умолчанию per-mode (`multiple`/`tags`/`combobox`), `null`-варианты;
- **контролируемость**: `open` prop держит попап, `showSearch` + иконка поиска;
- **матрицы иконок**: `clearIcon`/`removeIcon`/`searchIcon`/`loadingIcon`/`menuItemSelectedIcon`/`suffix` — каждый: prop / ConfigProvider / prop+context (приоритет) / allowClear-вложенность;
- **allowClear**: базовый `allowClearTest` — disabled, локализованная метка, кастомный иконка/лейбл, merge конфигов;
- **a11y поля**: кнопка очистки — нативная keyboard-focusable кнопка с локализованной меткой; `aria-haspopup/aria-expanded/aria-controls` связка combobox↔listbox, `aria-activedescendant` в виртуальном режиме, `aria-selected`/`aria-disabled` по опциям (вот она, «клавиатурная» часть: проверяются ARIA-контракты и фокусабельность);
- **депрекейшн-блок** целиком: `popupClassName`, `dropdownClassName`, `dropdownStyle`, `dropdownRender`, `onDropdownVisibleChange`, `dropdownMatchSelectWidth`, `showArrow`, `bounded`, `maxCount` — каждый со своим варнингом;
- **Form-интеграция**: valuePropName/onChange, валидация на `onBlur` (`validateTrigger`).

Реальный пример (тайминги + fake timers, Button):
```tsx
it.each(['prop', 'context'])('should delay the custom loading icon from %s', (source) => {
  jest.useFakeTimers();
  ...
  rerender(renderButton({ delay: 1000, icon: source === 'prop' ? loadingIcon : undefined }));
  expect(queryByText('Loading icon')).toBeNull();
  act(() => { jest.advanceTimersByTime(999); });
  expect(container.querySelector('button')).not.toHaveClass('ant-btn-loading');
  act(() => { jest.advanceTimersByTime(1); });
  expect(container.querySelector('button')).toHaveClass('ant-btn-loading');
  expect(queryByText('Loading icon')).toBeVisible();
  ...
});
```

### 2.3 Toggle-group (Checkbox / Radio / Segmented / Switch / Tabs)

- `checked`/`uncontrolled default`/`onChange` c аргументом `{ target: { checked, value } }`;
- групповой режим: массив значений, `options` (объекты/строки/ReactNode), disabled per-item;
- **полу-выбранное состояние** и «выбрать всё» — присутствует в Table.rowSelection (`preset selection options`) и checkbox-группах;
- снапшот-нормализация: для segmented в сериализаторе срезается атрибут `checked` с инпутов (React-версии различаются) — типичный приём;
- клавиатурный доступ проверяется через роли/ARIA (нативные input/`tabindex`) + axe, а не через симуляцию клавиш (см. примечание ниже).

> Примечание: **симуляции `fireEvent.keyDown` в собственных тестах antd почти нет** (проверено по Button/Select/Form/Table/Input/Tree/Menu/Tabs) — клавиатурная навигация протестирована в нижнем слое `rc-*` (через `rc-test`), а в antd проверяются FOCUS (`focusTest`), ARIA-контракты и axe. Это важный вывод: Eve может позволить себе более плотные keyboard-тесты, они дешёвые.

### 2.4 Оверлей (Select popup, Dropdown, Tooltip, Popover, Modal, Drawer, Popconfirm)

- `demo-extend.test`: `TriggerMockContext popupVisible: true` — снапшот **открытого** контента каждого оверлея (отдельный снапшот warning-сообщений);
- контролируемый `open` + `onOpenChange`/`afterOpenChange`;
- `getPopupContainer` из ConfigProvider, кастомный контейнер (см. Table: «should support getPopupContainer inject by ConfigProvider»);
- **дедупликация порталов/попапов**: «should not render duplicated controlled Popover in column title when scroll is enabled»;
- взаимодействие попапов с формой: «should not affect Popup children style», «…popupRender children style of Select-like components»;
- a11y попапа: связка combobox↔listbox, роles опций, `aria-activedescendant` для виртуального списка;
- отдельный сьют `components/_util/__tests__/useZIndex.test.tsx` (148s!) — z-index-стеки оверлеев;
- `focusTest` c `refFocus` для автофокуса внутри.

### 2.5 Data-display (Table, List, Descriptions, Empty…)

Table — разбить по подсистемам, не один файл:

| Файл | `it` | Ключевые сценарии |
|---|---|---|
| `Table.test.tsx` | ~40 | JSX-columns, обновление columns по props, loading, `onHeaderCell`, ellipsis+title, align, rowKey (warnings «index в rowKey»), ref/scrollTo, скрытые колонки, `aria-*`/`data-*`, `prefers-reduced-motion` (`reduced motion` describe), DOM-стабильность |
| `Table.sorter.test.tsx` | 42 | контролируемый `sortOrder`, порядок, multicolumn |
| `Table.filter.test.tsx` | **97** | типы значений фильтров, tree-mode, «все контролируемые или нет», пустое состояние, `filterDropdownProps`, поиск |
| `Table.rowSelection.test.tsx` | **86** | checkbox/radio, `checkStrictly` для деревьев, пресеты, кэш выбранных ключей между страницами, disabled-строки, сохранение при фильтрации |
| `Table.pagination.test.tsx` | 38 | placement, контролируемая |
| `Table.expand.test.tsx` | 12 | expand all, `expandIconColumnIndex`, вложенные данные |
| `Table.virtual.test.tsx` | ~8 | структура `holder`, `scrollTo` через ref, edit-cell, warning «`scroll.y` must be number» |
| `empty.test.tsx`, `Table.filterData.test.ts`, `Table.filterSearch.test.tsx`, `Table.order.test.tsx`, `sorter-column-update.test.tsx` | мелкие | чистые функции фильтрации/сортировки юнитами, регрессии |
| `semantic.test.tsx` (12 КБ) / `demo-semantic` | — | семантические слоты |

Реальный пример (Form → порядок статусов валидации):
```tsx
it('validate status should be change in order', async () => {
  const CustomInput = (props) => {
    const { status } = Form.Item.useStatus();
    useEffect(() => { onChange(status); }, [status]);
    return <Input {...props} />;
  };
  ...
  await changeValue(0, '1');
  expect(onChange).toHaveBeenNthCalledWith(idx++, 'validating');
  expect(onChange).toHaveBeenNthCalledWith(idx++, 'error');
  ...
  await changeValue(0, '111');
  expect(onChange).toHaveBeenNthCalledWith(idx++, 'validating');
  expect(onChange).toHaveBeenNthCalledWith(idx++, 'success');
});
```

---

## 3. Тяжёлые компоненты: чек-листы

### 3.1 Form (`components/form/__tests__/`: index.test.tsx ~99 КБ, list.test.tsx, label-align, list-noStyle, ref, semantic, useVariants, type, complex-form-control)

**Валидация**
- правила: `required`, `len`, async-валидаторы, `warningOnly`, кастомные `messageVariables`;
- `validateTrigger` (onChange/onBlur) — отдельный тест на onBlur;
- «validate status should be change in order» — последовательность `validating → error/success` через `useStatus` consumer (с учётом двойного рендера React 18/19 — тест это знает!);
- сброс ошибок: «clear validation message when…», «should remove Field and also reset error», «not warning when remove on validate», «no warning when reset in validate»;
- `help`/`extra`: className-состояния (`normal`/`''`/`false`), ошибка при кастомном help, обновление help без предупреждений.

**aria-цепочки** (показательно!): управляющий элемент получает `aria-describedby` на id help/extra (с конкатенацией собственного описания и имён формы), `aria-invalid` при ошибках, `aria-required` при `required`/rule-required; `label htmlFor` ↔ id контрола, генерация id, чёрный список имён, «htmlFor=null отключает связь».

**dependencies / shouldUpdate / render-props**
- «render functions require either `shouldUpdate` или `dependencies`» (warning), конфликт `shouldUpdate`+`dependencies`, `name` не работает с render-props, несколько детей с `name`, «not repeat render when Form.Item is not a real Field» (счётчики рендеров!), «should avoid re-render».

**Form.List** (`list.test.tsx`)
- `it.each` по операциям add/remove(0)/remove(1) — итоговые `onFinish` значения, ошибки списка (`list errors`), пустой список, `name===0` (не варнить!), `name: []`/`null` → warning.

**API-обвязка**
- `scrollToField`/`scrollToFirstError`/`focusField` (мок `scrollIntoView`, проверка `{block:'start', scrollMode:'if-needed'}`, «только в правильной форме», варианты через `useForm` и `ref` — параметризованный `test(name, genForm)`);
- идентичность инстанса («return same form instance»), `useFormInstance`, `Form.Item.useStatus`;
- `initialValue`/`preserve`/`getValueProps`/`defaultValue`-warnings, динамический `required`;
- layout: colon («strip trailing colon только у строковых label»), `requiredMark` (+ кастомная логика), `label=null`, `labelCol`, labelHeight-токены, `hidden`/`noStyle` (+«noStyle не портит status» — большая `it.each` матрица статусов), `hasFeedback` (success/авто-вывод состояния/кастомные иконки);
- disabled: форма disables всё, но «component's own disabled wins» и «Segmented не дизейблится»;
- тултип в label (ReactNode/TooltipProps/ConfigProvider), локали вложенного ConfigProvider.

### 3.2 Table
См. таблицу в §2.5. Общий приём: **каждая тяжёлая подсистема = отдельный файл** + чистые функции (filterData, sorter value) тестируются юнитами без DOM + явные перфоманс-ассерты: «not repeat render», «InputNumber with hasFeedback should keep **dom stable**» (важный id-класс тестов: DOM не должен дёргаться между рендерами), «should avoid re-render».

---

## 4. A11y, визуальные и межокруженческие регрессии

- **jest-axe** (`axe` + `toHaveNoViolations`): общий `accessibilityTest(Component, disabledRules)` гоняется на каждом демо (~69 компонентов). Тонкости: axe-сканы ставятся в очередь (нельзя параллелить), временно отключаются fake-timers, моки ResizeObserver/fetch, известные исключения задокументированы в тестах (например, Table: `disabledRules: ['label','empty-table-header','nested-interactive','button-name']` — «waiting for fix»).
- **Ручные a11y-тесты** поверх axe: Form aria-цепочки, Select combobox/listbox/activedescendant, кнопка очистки — keyboard-focusable с локализацией.
- **Image snapshots** (`image.test.ts` ×67): puppeteer-скриншоты демо в 3 темах + mobile → `imageSnapshots/*.png`. Дифф **не** в Jest: отдельный контур `npm run test:visual-regression` — `scripts/visual-regression/build.ts` (sharp/pngjs/**@blazediff/core**, resize под общий размер, заливка фона для dark) сравнивает снимки ветки с базой, генерит HTML-отчёт (`report-template.html`), заливает в OSS, GitHub-workflow с approve-шагом (`.github/workflows/visual-regression-*.yml`).
- **SSR/hydration**: `node.test.tsx` — renderToString всех демо в node-окружении не бросает; `components/splitter/__tests__/ssr.test.tsx`; демо-снапшоты идут через `renderToString` («align server & client»); dist-тест проверяет «hook order стабилен после перерендера» (классический hydration-баг).
- **Совместимость окружений**: тесты против src/es/lib/dist/dist-min (LIB_DIR), React-версии (`ut-install-react-18`, сериализаторы сглаживают различия React 17/18/19, `MOCK_USE_ID=false` для image-контура), `tsc:old` против старых типов React, прогон и под Jest, и под Vitest.
- **getComputedStyle**: в `tests/setup.ts` замокан для псевдоэлементов (jsdom их не считает) — возвращается объект с дефолтами (`width:'0px'`, `display:'block'`…); сами проверки стилей идут по inline-стилям/классам и через `toHaveStyle`.

---

## 5. Необычное и полезное (взять на заметку)

1. **Демо как контракт** — главный аттестат качества: каждое демо рендерится 4 раза (SSR-снапшот, снапшот с открытыми попапами, axe, скриншот) и 4-й — против каждой сборки бандла. Ловит и регрессии вёрстки, и warnings, и поломку сборки.
2. **Снапшоты warning-сообщений**: `demo-extend` снапшотит множество сообщений `console.error` — изменение текста варнинга ломает снапшот осознанно.
3. **`resetWarned()`** из `components/_util/warning` — сброс кэша «варнинг уже показан» перед каждым warning-тестом (иначе дедупликация съедает повторные вызовы).
4. **Нормализация снапшотов сериализатором**, а не ручными правками: устойчивость к версиям React, пустым text-нодам, DnD-id, `data-reactroot`.
5. **Субъективно-визуальные проверки → числа**: «dom stable» (сравнение DOM между рендерами), счётчики рендеров (`should avoid re-render`, `not repeat render`) вместо мнений о перфомансе.
6. **`it.each`-матрицы** prop × context × дефолт — систематичное покрытие приоритетов конфигурации.
7. **Параметризованные тесты функций фабрик** (`testList(name, renderField)`, `test(name, genForm)`) — один сценарий на несколько реализаций API (useForm / ref).
8. **Тесты типов в Jest** (`type.test.tsx`): JSX/дженерики внутри `it`, `expect(x).toBeTruthy()` — просто чтобы файл был тестом; контракт типов держит `tsc --noEmit` (+ на старом React).
9. **Dekko-тесты бандла**: экспорты UMD == исходному entry, экспорт `version`, `use client`-директивы, наличие style-файлов, `lib` vs `es` эквивалентность. Контракт «бандл = исходники» без единого DOM.
10. **`domSequencer.mjs`** — deterministic-балансировка шардов по табличке оценок; обновляется командой `gh run view … --log | grep 'PASS'`.
11. **Тесты «медленных» таймеров**: `waitFakeTimer` (advance по 1000ms × 20), `jest.useFakeTimers({ now: mockNow })` — фиксация «сейчас» для снапшотов (MockDate).
12. **Lint-контуры как тесты**: `lint:changelog` (генерация и сверка changelog per-компонент), `lint:design-md` (Google design.md lint), `lint:style` (check-cssinjs — запрет определённых CSS-приёмов).
13. **`demoPreprocessor`**: `.md`-демо импортируются как тестовые фикстуры прямо из документации.

---

## 6. Что адаптировать в $mol-мире (Eve)

У нас: реактивные классы + `view.tree`, тесты `$mol_test` в node и web-бандлах, DOM через jsdom/браузер, нет React-рендера и его «rerender/unmount». Перевод понятий:

| Ant Design | Eve / $mol |
|---|---|
| `render(<C/>)` из @testing-library | создать инстанс класса, `dom_node()` (или `dom_tree()`) для форс-рендера, далее обычные DOM-запросы; «unmount» = просто отпустить инстанс (проверка, что teardown `$mol_dom_render_helpers`/авторанов не оставляет мусора) |
| props/`setState` | присвоение в реактивные поля (`Value()`, `Enabled()`…); далее `$mol_atom2` прогоняет обновления — для ассертов «DOM обновился» дёрнуть синхронизацию (`$mol_atom2_actual` / прогнать задачи) |
| controlled/uncontrolled | тот же контраст через поле: «внешнее значение перетирает ввод» vs «ввод пишет в поле» — два класса тестов |
| fake timers + `waitFakeTimer` | `$mol_after_timeout`/`$mol_time` — свой fast-forward или реальные таймы с малыми значениями; хелпер `wait(мс)` как `sleep` |
| `resetWarned` + spy console.error | свой `warning_spy()` вокруг `$mol_fail`/логгера Eve; сбрасывать кэш дедупликации предупреждений |
| demoTest (SSR-снапшоты демо) | **демо/shoсase-классы Eve как фикстуры**: прогнать каждый демо-вью, снапшотить `outerHTML` с нормализацией (срезать динамические id/порядок атрибутов/хеши) — один snapshot-сериализатор на все тесты |
| `demo-extend` (попапы открыты) | форсировать состояние оверлеев через их реактивные поля (`Opened(true)`) перед снапшотом |
| a11y (jest-axe + ручные aria) | прогнать `axe`/`axe-core` над `dom_node()`; обязателен **ручной aria-контракт** (Form-цепочки aria-describedby/aria-invalid, роли listbox/option) — это дешёвле и полезнее, чем axe |
| `focusTest` | `elem.focus()/blur()` + ассерты `document.activeElement` и вызовов обработчиков; автофокус при `dom_node()` |
| `mountTest` | создать/уничтожить дерево дважды, ошибок нет |
| `rootPropsTest` | прокидывание `class_name`/`style_name`/`data-*`/`aria-*` к корневому dom-узлу |
| imageDemoTest + VR-контур | фаза 2: puppeteer по демо-странице web-бандла, скриншоты в 3 темах (Eve-токены), дифф в отдельном шаге CI (не в $mol_test) |
| `LIB_DIR`-прогон | наши тесты уже гоняются в node и web бандлах — добавить «те же тесты против собранного бандла» (контракт сборки, аналог dekko: список экспортируемых классов == исходникам) |
| `type.test.tsx` | у $mol типы и так проверяются компиляцией view.tree — оставить `tsc --noEmit` обязательным контуром, явные `sample`-«type tests» не нужны |
| domSequencer | при росте набора — балансировка шардов по оценкам |

### Рекомендуемый файловый шаблон для компонента Eve

```
eve/<name>/
  <name>.view.tree            # компонент
  <name>.test.ts              # $mol_test: поведение (сценарии ниже)
  <name>.demo.ts              # демо/витрина (фикстура для снапшотов)
  <name>.snap.test.ts         # снапшот outerHTML демо + открытие оверлеев
  <name>.a11y.test.ts         # axe + ручные aria-контракты
```

### Категории сценариев для `$mol_test` (переносим из §2)

- **base**: mount/размонтирование, root-props, демо-снапшот, a11y, edge-контент (пусто/0/null), предупреждения;
- **surface/кнопка**: варианты/размеры, disabled (не кликается, не навигирует), загрузка с задержкой (таймеры!), иконки и их приоритеты, autoFocus;
- **поле ввода**: controlled/uncontrolled, onChange-событие, очистка (disabled/локализация/иконка), статусы валидации, focus/blur-колбэки, клавиатурная доступность табом;
- **toggle-group**: выбран/не выбран/частично, групповое значение, disabled per-item, ARIA-роли;
- **оверлей**: открытие/закрытие реакцией поля, контролируемое состояние, контейнер рендера, дедупликация, z-index, фокус внутрь, роли;
- **data-display**: пустые состояния, крайние данные, идентичность строк (ключи), сортировка/фильтрация (чистые функции юнитами), виртуализация (структура holder + scrollTo), **«DOM stable»** и счётчики перерисовок.

Главные три принципа antd, которые стоит перенести: (1) **демо — это контракт**, прогоняемый по всем слоям; (2) **матрицы prop × context × default** вместо точечных тестов; (3) **цифровые перф-ассерты** (DOM stable, render count) вместо ручной оптимизации.

---

## 7. Карта файлов и утилит antd (ссылки)

**Конфиги и раннеры**
- [.jest.ts](https://github.com/ant-design/ant-design/blob/master/.jest.ts) — основной (jsdom), `getTestRegex(LIB_DIR)`, препроцессоры
- [.jest.node.ts](https://github.com/ant-design/ant-design/blob/master/.jest.node.ts) — SSR/node, [.jest.image.ts](https://github.com/ant-design/ant-design/blob/master/.jest.image.ts) — puppeteer, [.jest.site.ts](https://github.com/ant-design/ant-design/blob/master/.jest.site.ts)
- [package.json](https://github.com/ant-design/ant-design/blob/master/package.json) — скрипты `test`, `test:all`, `test:image`, `test:node`, `test:dekko`, `test:visual-regression`, `test:vitest`, `size-limit`, `lint:style`, `tsc:old`
- [scripts/test-all.sh](https://github.com/ant-design/ant-design/blob/master/scripts/test-all.sh) — полный конвейер против всех сборок
- [tests/domSequencer.mjs](https://github.com/ant-design/ant-design/blob/master/tests/domSequencer.mjs) — балансировка шардов

**tests/**
- [tests/utils.tsx](https://github.com/ant-design/ant-design/blob/master/tests/utils.tsx) — render/renderHook/sleep/waitFakeTimer/triggerResize/MockDate
- [tests/setup.ts](https://github.com/ant-design/ant-design/blob/master/tests/setup.ts) — jsdom-моки (matchMedia, getComputedStyle-псевдоэлементы, useId, AnimationEvent…)
- [tests/setupAfterEnv.ts](https://github.com/ant-design/ant-design/blob/master/tests/setupAfterEnv.ts) — snapshot-сериализаторы, LIB_DIR подмена бандла
- [tests/shared/demoTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/demoTest.tsx) — `demoTest` / `extendTest` / `semanticDemoTest` / `createPostFn`
- [tests/shared/imageTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/imageTest.tsx) — `imageTest` / `imageDemoTest`
- [tests/shared/accessibilityTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/accessibilityTest.tsx) — `accessibilityTest` / `accessibilityDemoTest` (jest-axe)
- [tests/shared/focusTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/focusTest.tsx), [mountTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/mountTest.tsx), [rootPropsTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/rootPropsTest.tsx), [allowClearTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/allowClearTest.tsx), [maskTest.ts](https://github.com/ant-design/ant-design/blob/master/tests/shared/maskTest.ts), [rtlTest.tsx](https://github.com/ant-design/ant-design/blob/master/tests/shared/rtlTest.tsx), [semanticStylePriority.ts](https://github.com/ant-design/ant-design/blob/master/tests/shared/semanticStylePriority.ts), [demoTestContext.ts](https://github.com/ant-design/ant-design/blob/master/tests/shared/demoTestContext.ts)
- [tests/dekko/](https://github.com/ant-design/ant-design/tree/master/tests/dekko) — `dist.test.ts`, `exports.test.ts`, `lib-es.test.ts`, `style.test.ts`, `use-client.test.ts`
- [tests/dist.test.tsx](https://github.com/ant-design/ant-design/blob/master/tests/dist.test.tsx) — UMD-контракты
- [components/__tests__/node.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/__tests__/node.test.tsx) — SSR всех демо в node

**Примеры компонентов**
- Button: [index.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/index.test.tsx), [a11y.test.ts](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/a11y.test.ts), [demo.test.ts](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/demo.test.ts), [demo-extend.test.ts](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/demo-extend.test.ts), [image.test.ts](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/image.test.ts), [wave.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/wave.test.tsx), [variant.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/variant.test.tsx), [semantic.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/button/__tests__/semantic.test.tsx)
- Select: [index.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/select/__tests__/index.test.tsx), [a11y.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/select/__tests__/a11y.test.tsx) (roles combobox/listbox/activedescendant)
- Form: [index.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/form/__tests__/index.test.tsx), [list.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/form/__tests__/list.test.tsx), [type.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/form/__tests__/type.test.tsx), [ref.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/form/__tests__/ref.test.tsx), [useVariants.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/form/__tests__/useVariants.test.tsx)
- Table: [Table.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.test.tsx), [Table.filter.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.filter.test.tsx), [Table.rowSelection.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.rowSelection.test.tsx), [Table.sorter.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.sorter.test.tsx), [Table.pagination.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.pagination.test.tsx), [Table.expand.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.expand.test.tsx), [Table.virtual.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/Table.virtual.test.tsx), [demo-extend.test.ts](https://github.com/ant-design/ant-design/blob/master/components/table/__tests__/demo-extend.test.ts)
- Warning-тесты: [components/_util/\_\_tests\_\_/warning.test.tsx](https://github.com/ant-design/ant-design/blob/master/components/_util/__tests__/warning.test.tsx), `components/{message,modal,notification}/__tests__/static-warning.test.tsx`
- VR: [scripts/visual-regression/build.ts](https://github.com/ant-design/ant-design/blob/master/scripts/visual-regression/build.ts), [.github/workflows/visual-regression-diff-build.yml](https://github.com/ant-design/ant-design/blob/master/.github/workflows/visual-regression-diff-build.yml)
