# Тестовые подходы Fluent UI / Material UI / React Aria / Ariakit — что взять для DS Eve на $mol

> Фокус: переиспользуемые **conformance-наборы** тестов (контракт «любой компонент обязан это уметь»)
> и **поведенческие** тесты клавиатуры/фокуса/a11y. Проверено по исходникам master/main веток (дек. 2026).

---

## 1. Conformance-идеи библиотек

### 1.1 Fluent UI — `@fluentui/react-conformance` (isConformant)

Исходники:
- `packages/react-conformance/src/{isConformant.ts, defaultTests.tsx, types.ts, defaultErrorMessages.tsx}`
  https://github.com/microsoft/fluentui/tree/master/packages/react-conformance
- расширение для стилей: `packages/react-components/react-conformance-griffel`
- готовый шаблон пакета генерируется генератором `tools/workspace-plugin/src/generators/react-library` — т.е. **conformance зашит в каркас нового компонента**.

**Механика.** `isConformant(...testInfo)` мержит опции (`merge`), оборачивает всё в `describe('isConformant')`,
строит TS-programma + `react-docgen-typescript` (ComponentDoc про пропсы) и прогоняет **все defaultTests, кроме
отключённых по списку `disabledTests`**, плюс `extraTests`:

```ts
// packages/react-conformance/src/isConformant.ts (фрагмент)
describe('isConformant', () => {
  const tsProgram = createTsProgram(componentPath, mergedTsConfig);
  const componentInfo = getComponentDoc(componentPath, tsProgram) // .find(by displayName)
  for (const test of Object.keys(defaultTests)) {
    if (!disabledTests.includes(test)) {
      defaultTests[test](mergedOptions, componentInfo, tsProgram);
    }
  }
  if (extraTests) { /* ... то же для extraTests ... */ }
});
```

Каждый конformance-тест — словарь `имя-теста → функция`, которая **сама объявляет `it(...)`** и кидает
детализированное сообщение из `defaultErrorMessages.tsx` (что сломалось и как чинить). Тесты делятся на
«без TS» (1 аргумент) и «с TS-meta» (компонент-док + ts.Program) — первые можно гонять без typecheck.

**Полный список defaultTests (имена — они же ключи `disabledTests`):**

| тест | что проверяет |
|---|---|
| `exports-component` | файл экспортирует компонент под правильным именем (или default, если `useDefaultExport`) |
| `component-renders` | рендер с `requiredProps` не бросает исключений |
| `component-has-displayname` | displayName/имя конструктора совпадает с ожидаемым (`^(Customized\|Styled)?Name(Base)?$`) |
| `component-handles-ref` | переданный ref попадает на HTMLElement *где-то* в DOM |
| `component-has-root-ref` | ref — именно на root-узел (или на `primarySlot` через `root: { ref }`) |
| `omits-size-prop` | кастомный проп `size` не «протёк» в нативный атрибут `[size]` (по данным docgen) |
| `component-handles-classname` | пользовательский className реально применён к целевому узлу |
| `component-preserves-default-classname` | дефолтные classNames при этом не потеряны (снимок без className сверяется с рендером с className) |
| `component-has-static-classnames-object` | экспортируется `buttonClassNames = { root: 'fui-Button', icon: 'fui-Button__icon' }` (формат `fui-Comp` / `fui-Comp__part`), и все эти классы реально присутствуют в DOM (для порталов — через `getPortalElement`) |
| `name-matches-filename` | displayName совпадает с именем файла |
| `exported-top-level` | `import { Button } from '@fluentui/react-components'` работает (сверка с `src/index`) |
| `has-top-level-file` | есть `src/<Component>.tsx`, экспортирующий тот же класс |
| `kebab-aria-attributes` | все aria-пропсы в kebab-case (`aria-label`, не `ariaLabel`) |
| `consistent-callback-names` | колбэки называются `on[Part][Event]` и не в прошедшем времени (`onChange` ✅, `onChanged` ❌) |
| `consistent-callback-args` (deprecated) | сигнатуры колбэков `(ev, data)` — проверяется через TS API (`getCallbackArguments`, `validateCallbackArguments`) |
| `primary-slot-gets-native-props` | распределение пропсов по слотам: `className`/`style` → root, `ref`, data-атрибуты и прочие нативные → primary slot (проверяется маркером `data-primary-slot`) |

**Опции `IsConformantOptions`** (`types.ts`): `componentPath`, `Component`, `displayName`, `requiredProps`,
`renderOptions`, `disabledTests: string[]`, `disableTypeTests`, `isInternal`, `extraTests`, `useDefaultExport`,
`elementRefName`, `getTargetElement(result, attr)` (для порталов/нестандартного DOM), `primarySlot`,
`testOptions` (настройки отдельных тестов: prefix классов, ignoreProps, наборы пропсов для проверки статических классов с порталом).

**Как подключается к компоненту** — локальная обёртка в каждом пакете (`src/testing/isConformant.ts`, кладётся генератором):

```ts
// packages/react-components/react-button/library/src/testing/isConformant.ts
import { isConformant as baseIsConformant } from '@fluentui/react-conformance';
import griffelTests from '@fluentui/react-conformance-griffel';

export function isConformant<TProps>(testInfo) {
  baseIsConformant({
    tsConfig: { configName: 'tsconfig.spec.json' },
    componentPath: require.main?.filename.replace('.test', ''), // ← из имени файла теста!
    extraTests: griffelTests,                                    // ← стилевые conformance-тесты
  }, testInfo);
}
```

```ts
// Button.test.tsx — вызов занимает 4 строки
describe('Button', () => {
  isConformant({ Component: Button, displayName: 'Button', primarySlot: 'root' });
  ...
});
```

**Стилевое расширение `react-conformance-griffel`** (`extraTests`): тест `overridesWin` — пользовательские
стили/className обязаны перебивать дефолтные стили компонента; кастомные jest-матчеры
`toHaveMergeClassesCalledTimesWithClassName`, `toContainClassNameLastInCalls` (проверяют порядок аргументов
`mergeClasses()` — кто выигрывает в CSS-каскаде).

**Ещё идеи Fluent:**
- **Глобальный конformance-тест по всему репозиторию** — `packages/react/src/components/ComponentConformance.test.tsx`:
  glob по `src/components/**/index.ts*`, для каждого компонента `it('X imports the package version file')`
  (проверка единого реестра версий/пакетов). Идея «одного теста, который сам находит все компоненты».
- **Уровни тестов V9-пакета** (`react-button`, `react-switch`, `react-menu`, ...):
  1. unit-jest + `@testing-library/react` в `library/src/**/*.test.tsx` (компонентные) **и отдельно hook-тесты** `useButton.test.tsx` (логика без DOM-контракта);
  2. conformance `isConformant` в каждом компонентном тесте;
  3. VR-скриншоты: Storybook-истории в `apps/vr-tests-react-components` (+ `apps/vr-tests-web-components`);
  4. a11y: `packages/a11y-testing` — «behavior definitions» (сверка реализации с ARIA-паттерном: role/states/handlers),
     используется в `react-button`/`react-link`; плюс axe-прогоны в CI;
  5. perf: `apps/perf-test-react-components` + `scripts/perf-test-flamegrill` (рендер-сценарии, flamegraph-сравнение);
  6. bundle-size: `bundle-size/*.fixture.js` на пакет + workflow `.github/workflows/bundle-size.yml` (комментит прирост в PR);
  7. API-контракт: `api-extractor`, `etc/*.api.md` и eslint-правила (`consistent-callback-type` и т.п.).

**Типовой сценарный набор компонента (примеры из репо):**
- *Button* (`Button.test.tsx`): isConformant → «meets accessibility requirements» (axe/jest-axe) → «when rendered as a button»:
  рендер, можно фокусировать, нельзя фокусить при `disabled`, можно при `disabledFocusable`, клик вызывает onClick,
  клик не срабатывает при disabled/disabledFocusable → «when rendered as an anchor»: role/tabindex без href, фокус, disabled-варианты.
- *Switch*: дефолтное состояние, `id`, ref на `<input>`, дефолт unchecked, `defaultChecked`, `checked`,
  игнорирование апдейтов `defaultChecked`, uncontrolled переключение / controlled — НЕ переключается / disabled — НЕ переключается /
  `disabledFocusable` — фокусируется но не переключается, `onChange` с корректным значением, «получает пропсы от окружающего Field»,
  и отдельный блок «DOM attributes»: «не рендерит компонентные пропсы как DOM-атрибуты».
- *Menu*: onOpenChange открытие/закрытие, сохранение выбора после закрытия popup, рендер в `document.body` vs inline,
  `onCheckedValueChange`, controlled `checkedValues` и то же на уровне MenuList.
- *Combobox* (поведенческий эталон): открытие кликом/вводом/Enter/Alt+стрелки, закрытие Escape (и «Escape не всплывает в родительский dialog»!),
  «notifies of an input blur close only once», aria-owns/aria-controls на popup, name кнопки-шеврона из aria-label/labelledby,
  выбор кликом/Enter/Space («allows to input space» / «does not select with space while typing» / «uses space to select after arrowing»),
  навигация активной опции: стрелки, Home/End, PageUp/PageDown (вкл. «less than 10 options»), typeahead («move active option based on typing»),
  blur-поведение («revert value to matching selection on blur», «selects an option on blur from a closed combobox when the full value is typed»),
  multiselect (добавление к выбору, остаётся открыт, очистка введённого), disabled-опция не выбирается с клавиатуры, tab-away выбор.

### 1.2 Material UI — `describeConformance`

Исходники:
- обёртка: `packages/mui-material/test/describeConformance.ts` (20 строк, инжектит ThemeProvider/DefaultPropsProvider)
- реализация: пакет `@mui/internal-test-utils` → `describeConformance.js` / `describeConformance.d.ts` (unpkg), `fullSuite`
- вариации: `packages/mui-lab/test/describeConformance.ts`, `packages/mui-system/test/describeConformance.ts`
- v5-эпоха: `describeConformanceV5` / `describeConformanceUnstyled` из `test/utils` и `@mui/base/test-utils` (те же идеи, имена тестов: className, componentProp, spreadProps, themeDefaultProps, themeStyleOverrides, themeVariants, refForwarding, reactTestRender, mergeClassName).

**Механика.** Вызов — 1 выражение в файле теста; опции описывают «анатомию» компонента (muiName, классы, слоты,
наследуемый компонент), `only`/`skip` позволяют выбирать набор:

```js
// packages/mui-material/src/Button/Button.test.js
describeConformance(<Button startIcon="icon">Conformance?</Button>, () => ({
  classes,
  inheritComponent: ButtonBase,
  render,
  refInstanceof: window.HTMLButtonElement,
  muiName: 'MuiButton',
  testDeepOverrides: { slotName: 'startIcon', slotClassName: classes.startIcon },
  testVariantProps: { variant: 'contained', fullWidth: true },
  testStateOverrides: { prop: 'size', value: 'small', styleKey: 'sizeSmall' },
}));
```

```ts
// packages/mui-material/test/describeConformance.ts — паттерн «обёртка с дефолтами»
export default function describeConformance(minimalElement, getOptions) {
  return baseDescribeConformance(minimalElement, () => ({
    ThemeProvider, createTheme, DefaultPropsProvider,
    ...getOptions(),
  }));
}
```

**Полный `fullSuite` (ключи `only`/`skip`):**

| тест | что проверяет |
|---|---|
| `mergeClassName` (testClassName) | `className` применяется к root и не затирает `classes.root` |
| `componentProp` | `component="em"` (или тестовый компонент) рендерит другой тег/компонент, прокидывая пропсы |
| `componentsProp` | legacy `components={{ Root }}` |
| `propsSpread` | произвольные пропсы (`data-*` и др.) спредятся на root |
| `refForwarding` (describeRef) | `ref` даёт `refInstanceof` (HTMLElement / компонент-инстанс) |
| `rootClass` | у root есть класс `classes.root` |
| `slotsProp` | `slots={{ part: Custom }}` рендерит кастомный компонент/тег в слот, className из slotProps попадает на него (`expectedClassName`, `testWithComponent`, `testWithElement`, `isOptional`) |
| `slotPropsProp` | `slotProps={{ part: props }}` доезжает до DOM слота |
| `slotPropsCallback` | `slotProps` как функция |
| `slotPropsCallbackWithPropsAsOwnerState` | функция slotProps получает ownerState |
| `themeDefaultProps` | `theme.components.MuiX.defaultProps` влияет (через ThemeProvider **и** DefaultPropsProvider) |
| `themeStyleOverrides` | `theme.components.MuiX.styleOverrides` применяется (по состояниям/классам) |
| `themeVariants` | кастомные варианты темы (`testCustomVariant`, `testVariantProps`) |
| `themeCustomPalette` | компонент не падает с кастомной палитрой |

Опции `ConformanceOptions` дополнительно позволяют: `testDeepOverrides` (перекрытие вложенных слотов),
`testRootOverrides`, `testStateOverrides: { prop, value, styleKey }` (класс состояния, напр. `sizeSmall`),
`testLegacyComponentsProp`, `skip: ['classesRoot']`, `muiName` (проверка регистрации `muiName` для JSS-оверрайдов),
`render`/`renderToString` (SSR-рендер тоже входит в проверки), `after()`.

**Структура тестов компонента** — `packages/mui-material/src/<Comp>/<Comp>.test.js` рядом с исходником (не `__tests__`).
Типовой файл: `describeConformance(...)` → «should render with the root, text, colorPrimary classes but no others» (картa классов)
→ проверки предупреждений (spy на `console.error`) → сценарии по пропам (`describe('prop: X')`) → поведение → a11y/WCAG-блок.

Сценарии по ключевым компонентам (фактические заголовки):
- **Button**: карта классов; `component="span"` без warn; Emotion-совместимость («classes.root should overwrite builtin styles», «className should overwrite classes.root»); `prop: loading` (loading-обёртка, disabled, «cannot be enabled while loading», progressbar labelled by button, id-логика) и `loadingIndicator`; **«WCAG 2.2 conformance»**:
  `2.1.2 No Keyboard Trap` (фокус входит/выходит), `2.4.3 Focus Order` (одна tab-stop, disabled/loading уходят из таб-порядка),
  `2.5.2 Pointer Cancellation` (activate on click, не при отпускании вне цели), `3.2.1 On Focus` (фокус не активирует),
  `3.2.2 On Input` (смена состояния не активирует), `2.5.3 Label in Name` (видимый текст = accessible name, декоративная иконка не мешает),
  `4.1.2 Name, Role, Value` (role, link-роль при anchor, reflection disabled).
- **Select**: `pointer interactions`, `prop: inputProps`, `Space in the open listbox`, **`closed typeahead`**, `prop: onChange/value/multiple/open (controlled)/autoFocus/inputRef/name/native/renderValue/displayEmpty/readOnly/MenuProps/SelectDisplayProps/input`,
  `SVG icon`, `form submission`, `theme styleOverrides:`, `keyboard navigation in shadow DOM`, и блок `accessibility`:
  `aria-expanded` open/closed («ARIA 1.2»), `aria-disabled`/native `disabled`, `aria-required`, `aria-invalid` + error,
  «indicates that activating the button displays a listbox», combobox-role + `aria-controls` («does not set aria-controls when closed»),
  «identifies each selectable element containing an option», «indicates the selected option», поведение с ListSubheader/disabled-первыми
  детьми («first selectable option is focused to use the arrow»), label-логика («labelled by its visible value when it has no label», `labelId`, description).
- **TextField**: `structure`, `with a label`, `with a helper text`, `with an outline`, `prop: InputProps/inputProps/select`, `event: click`, `autofill` (AA), и **WCAG 2.2-блок**:
  `1.3.1` (helper text → accessible description, `required` → нативный required), `1.3.5` (autoComplete), `2.1.1 Keyboard`, `2.1.2 No Keyboard Trap`,
  `2.4.3 Focus Order`, `2.5.3 Label in Name`, `3.2.1/3.2.2`, `3.3.1 Error Identification` (aria-invalid + связь с сообщением), `4.1.2`.
- **Table**: `prop: component` (замена тега), базовый рендер и структура.

**Уровни тестов MUI:**
1. unit — vitest + `@mui/internal-test-utils` (`createRenderer`, `simulateKeyboardDevice`, `isJsdom`);
2. **VR-регрессии** — `test/regressions`: fixtures-компоненты + демо из docs; Playwright обходит каждый fixture в реальном браузере,
   скриншоты в `screenshots/$BROWSER/`, сравниваются с baseline (исторически Argos); `demoMeta.ts` хранит opt-in скриншотов и a11y-правил на демо;
   принцип: «новое поведение → добавь демо в docs, оно же станет скриншот-тестом»;
3. **a11y** — `test/regressions/a11y/`: axe-core фикстуры (цветовые матрицы, semantic states, text spacing, long label) + `criteriaSuites.mjs` —
   **матрица «компонент × критерии WCAG»** (`LAYOUT_CRITERIA = ['1.4.10','1.4.4','1.4.12']` и др.), из которой генерится `pnpm a11y:scorecard`;
4. **тесты типов** — `test/moduleAugmentation/*.spec.tsx` с индивидуальным tsconfig на кейс (custom props, slot props, breakpoints, typography variants…) — компилируемые проверки API;
5. bundle-size (`test/bundle-size`), бенчмарки (`test/benchmark/*.bench.tsx`: button/checkbox/menu/textField/tooltip/autocomplete), e2e в реальном браузере (`test/e2e`: FocusTrap, Rating, SelectFocusVisible, TextareaAutosize), интеграции сборки (`test/bundling/fixtures`: esbuild/next/vite/gatsby/snowpack/node-cjs/esm).

### 1.3 React Aria (+ Ariakit) — поведение/клавиатура/фокус

Исходники: `packages/@react-aria/test-utils` (adobe/react-spectrum), тесты в `packages/@adobe/react-spectrum/test/**`,
доки `docs/contributing/testing.md`, `packages/dev/s2-docs/pages/react-aria/*.mdx`; Ariakit: `packages/ariakit-test` + store-тесты `packages/ariakit-components/src/*/*-store.test.ts`.

**Философия React Aria (из testing-доков):**
1. **Запрашивать по ARIA-семантике** (role/label/text), а не по DOM-структуре и классам — семантика стабильна, структура меняется.
2. **События — как у реального пользователя**: «клик — это mousemove/mouseover → mousedown → focus → mouseup → click», поэтому
   `@testing-library/user-event`, а не `element.click()`.
3. **Тестировать каждую модальность**: мышь / клавиатура / touch — один и тот же сценарий прогоняется разными путями.
4. Таймеры/fake timers — продуманный `advanceTimer`, `waitFor`, отдельные сценарии для long press (press-and-hold).

**`@react-aria/test-utils` — «тестеры ARIA-паттернов» (это готовые поведенческие suites!):**

```ts
let testUtilUser = new User({ interactionType: 'mouse', advanceTimer: jest.advanceTimersByTime });
let combobox = testUtilUser.createTester('ComboBox', { root: screen.getByTestId('test_combobox') });
await combobox.open();                       // с учётом модальности и triggerBehavior
await combobox.selectOption({ option: 'One' });
```

Паттерны-тестеры: CheckboxGroup, ComboBox, Dialog (Modal/Popover), GridList, ListBox, Menu, RadioGroup, Select, Table, Tabs, Tree.
Каждый тестер инкапсулирует APG-взаимодействия **и сам проверяет семантику**, кидая понятные ошибки:
- `ComboBoxTester.open()` кликает триггер или фокусируется и жмёт `{ArrowDown}` (keyboard) или `[TouchA]` (touch), затем `waitFor` —
  «No aria-controls found on combobox trigger element» (т.е. тестер валидирует aria-контракт, а не только результат);
- `TabsTester`: `findTab({indexOrText})`, `keyboardNavigateToTab` **пропускает disabled/`aria-disabled` табы**, учитывает
  orientation (ArrowUp/Down vs ArrowLeft/Right), строит маршрут от текущего `document.activeElement`, есть `manualActivation`.
- `DialogTester` — проверки модальности/возврата фокуса, `MenuTester`/`SelectTester`/`TableTester`/`GridListTester`/`TreeTester` — аналогично по своим APG.

Плюс `packages/dev/test-utils` (жёсткие таймеры StrictMode-wrapper'ы, mock IntersectionObserver, `testSSR` — SSR-прогон, shadowDOM-хелперы) и старые `triggerPress`-утилиты (`@react-spectrum/test-utils`, вытеснены user-event).

**Типовой поведенческий набор (ComboBox.test.js, 6300 строк — «таблица сценариев»):**
`refs` → `opening` (мышь/клавиатура/focus/trigger) → `showing menu` → `typing in the textfield` (фильтрация contains-стратегией,
«should not match any items if input is just a space», «should clear the focused item when typing», menuTrigger-логика) →
`blur` (восстановление значения, закрытие) → `clears selection` → `async` (загрузка опций) → `controlled` / `uncontrolled` →
`combobox with sections` → `reset input value` → `loadingState` (семантика aria-busy и т.п.) → `mobile combobox` →
`accessibility` → `forms` (name/submit/FormData) → `links` (опции-ссылки, modifier-клики).
Блок `accessibility` (реальные тесты) — это ровно «использование сценариев APG + экранные дикторы»:
- «clears aria-activedescendant when user presses left/right arrow (NVDA fix)»;
- **live-анонсы**: «should announce when navigating into a section with multiple items», «announce the number of options available when filtering/opening», «announce when a selection occurs»;
- **аранжировка фокуса для SR**: «hide elements outside the combobox with aria-hidden», «not traverse into a hidden container», «not hide the live announcer element», «handle when a new element is added outside while open».

**Ariakit — `@ariakit-test`** (своя мини-библиотека взаимодействий, ~20 файлов):
`press` (клавиатура; отдельно обработаны Tab с `getNextTabbable`/`getPreviousTabbable`, «клавиатурная активация шлёт PointerEvent без pointerId» по спеке),
`click`, `rightClick`, `tap`, `hover`, `mouseDown/Up`, `focus`, `blur`, `type` (в т.ч. с `setSelectionRange` для текстовых полей),
`select`, `dispatch`, `query` (role-специфичные `getByRole`-генераторы на все ARIA-роли + text-запросы, «lazy» варианты),
`sleep`, `waitFor` (+ `wait-for`). Особенности:
- тесты гоняются и в **реальном браузере**, и в jsdom/happy-dom (существуют `*.jsdom.test.ts` варианты, проверяющие шимы PointerEvent —
  «dispatch-without-pointer-event»), есть `playwright.ts` для e2e — т.е. **одни и те же интеракции в разных средах**;
- **store-тесты без DOM**: `packages/ariakit-components/src/combobox/combobox-store.test.ts` и т.д. — чистые машины состояния
  (алиасы `inputValue`↔`value` синхронизируются между связанными store, `anchorElement` синкается с `comboboxElement`).
  Это уровень «поведение логики вообще без UI» — максимально близко к $mol-подходу.

---

## 2. Типовой шаблон тестов компонента DS (список сценариев по категориям)

Ниже — синтез трёх библиотек: сначала **обязательный контракт** (conformance-suite), потом сценарии по категориям.

### A. Conformance-контракт (ВСЕГДА, для любого компонента)
1. **Рендер-смоук**: монтируется без исключений с минимальными и с обязательными пропсами (`requiredProps`).
2. **Идентичность**: имя класса/модуля = имени файла; экспорт из корневого индекса пакета («top-level file + barrel export»).
3. **Root-контракт**: ожидаемый тег root; `dom_ref`-аналог указывает на root (а не на произвольный узел); extra-слот правильный (`primarySlot`).
4. **Атрибуты/классы**: пользовательский класс сливается с дефолтными (не затирает их); статический словарь классов
   (`root: 'e-*'`, `part: 'e-*__part'`) экспортирован и реально присутствует в DOM (включая порталы);
   компонентные опции **не** утекают в DOM-атрибуты (`omits-size-prop`, «does not render component props as DOM attributes»).
5. **Стили/переопределения**: пользовательские стили/кастомный «styled»-пер-класс перебивают дефолтные (Fluent `overridesWin`; MUI `mergeClassName`/`classes.root`/Emotion-совместимость).
6. **Расширяемость root**: замена тега/компонента root (`component`-prop у MUI, `as`-подобные паттерны) с прокидыванием пропсов.
7. **API-конвенции имён**: aria — только kebab-case; колбэки — `on[Part][Event]`, не прошедшее время; аргументы колбэков стабильны `(ev, data)`.
8. **Реестр темы/конфига**: дефолты и переопределения из глобальной конфигурации (MUI `themeDefaultProps/themeStyleOverrides/themeVariants`) —
   для Eve-аналог: из глобального токен-хука/темы DS.
9. **Типы/ـــــAPI surface**: компилируемая проверка сигнатур (MUI moduleAugmentation, Fluent api-extractor + TS-чек через docgen).

### B. По категориям компонентов
- **Кнопка/ссылка (action)**: фокусируется; `disabled` не фокусируется и не активируется; «disabledFocusable»-аналог (aria-disabled + таб-стоп);
  активация мышью/Enter/Space; «не активируется при фокусе» (3.2.1) и «не при смене состояния» (3.2.2);
  pointer cancellation (отпустил вне цели — нет действия); accessible name = видимый текст (иконка-декор не мешает).
- **Тоггл/чекбокс/радио (toggle)**: дефолт = unchecked; `default*` читается один раз (игнор апдейтов); uncontrolled переключается,
  controlled — нет (вызывает onChange и ждёт синхронизации); disabled — не переключается; onChange-пейлоад корректен;
  для radio — стрелки в группе, roving tabindex, только один tab-stop.
- **Поле ввода (field)**: ввод текста → value/onChange; readonly/invalid/required → атрибуты и `aria-invalid`/`aria-required`;
  label-связка (label → accessible name), helper/error → `aria-describedby`; autofocus; single tab stop; «фокус входит и покидает» (нет keyboard trap);
  autofill/`autocomplete`; ввод спецсимволов (пробел, IME) не «съедается» шорткатами.
- **Оверлей (popup/dialog/menu/tooltip)**: открытие (клик/Enter/стрелка вниз/focus-триггер), закрытие (Escape — **без всплытия в родительский оверлей**, клик вне, blur, выбор);
  роль и `aria-expanded`/`aria-controls`/`aria-haspopup`; возврат фокуса на триггер после закрытия; фокус-трап для модалок;
  рендер в прямом DOM против inline; «один onOpenChange на открытие/закрытие» (без дублей).
- **Список/меню/табы (collection)**: навигация активного элемента (стрелки, Home/End, PageUp/PageDown с учётом размера списка),
  пропуск disabled/заголовков; typeahead по буквам (и «не искать, если совпадение уже в фокусе»); выбор кликом/Enter/Space
  (Space не выбирает во время печати в freeform); roving tabindex, активный элемент = выбранный при открытии;
  для табов — orientation-зависимые клавиши, manual activation, отключённые табы пропускаются; для списков с секциями — «первая активная опция под заголовком».
- **Тяжёлые (select/combobox/form/table)** — всё выше +:
  controlled/uncontrolled варианты каждого состояния (value/open/selectedOptions); multiselect (добавление к выбору, остаётся открыт,
  очистка ввода); async/загрузка (`loadingState`, анонсы), freeform-логика; участие в форме (name, FormData, submit);
  связка вложенных слотов (startIcon/endAdornment…, `testDeepOverrides`); поведение в shadow DOM;
  live-анонсы для SR (кол-во опций при фильтрации, событие выбора, вход в секцию); маскирование окружающего контента (`aria-hidden` вокруг открытого списка);
  таблица — навигация по ячейкам, сортировка/выделение строк, sticky-шапка (VR), производительность на 1000 строк (perf).

### C. Инфраструктурные слои (не про компонент, но обязателны для DS)
- **VR-скриншоты**: по одному fixture на «интересное» состояние (краевые случаи переполнения, многострочность, disabled-матрицы) + демо из документации как тест.
- **a11y-axe + WCAG-матрица**: axe-фикстуры на «семантические состояния» (default/disabled/error/error+label...) и цветовые матрицы;
  явная матрица «компонент → критерии WCAG» с известными исключениями (`skipCriteria`).
- **Тесты типов/API surface**, **bundle-size**, **бенчмарки рендера**, **SSR-прогон**, **e2e-фокус-тесты** (focus-visible, порядок фокуса) в реальном браузере.

---

## 3. Поведенческие тесты клавиатуры/фокуса/a11y (React Aria / Ariakit) — выжимка приёмов

1. **Сценарии как «таблица модальностей»**: каждое взаимодействие описывается в трёх вариантах (mouse/keyboard/touch)
   через `interactionType`; тестер сам выберет нужную последовательность событий (`click` vs `focus+ArrowDown` vs `pointer [TouchA]`).
2. **Тестеры-паттерны, а не сырые события**: `ComboBoxTester.open()/selectOption()/setSelectedOption...`, `TabsTester.selectTab()/keyboardNavigateToTab`
   — в тестах читается намерение («открыть», «выбрать»), а не цепочка событий. Каждый тестер дополнительно **валидирует aria-контракт**
   (наличие `aria-controls`, role, отсутствие навигации в disabled) — падение с сообщением «No aria-controls found on combobox trigger element».
3. **APG как источник сценариев**: для каждого паттерна — сверка с WAI-ARIA APG-примером
   (в комментариях React Aria прямо ссылаются на `w3.org/WAI/ARIA/apg/patterns/combobox/examples/...`); т.е. тест-сьют = «пример APG, прогоненный вслепую».
4. **Фокус — отдельный гражданин**: проверять `document.activeElement` после каждого шага; порядок табуляции (single tab stop, roving tabindex);
   возврат фокуса (restore focus) для оверлеев; «нет keyboard trap» (фокус входит и выходит).
5. **Тонкая клавиатура**: typeahead (буквы, таймаут сброса, «не прыгать, если текущая опция уже совпадает»), Home/End, PageUp/PageDown
   (с зависящим от размера списка шагом), Alt+стрелки, Space vs «печатание пробела», Escape-иерархия (вложенные поповеры),
   Enter-выбор, Tab-away-выбор, поведение при `manualActivation`.
6. **a11y-за пределами axe**: live-регионы (что именно анонсируется при навигации/фильтрации/выборе, порядок чтения секций);
   очистка `aria-activedescendant` для NVDA; `aria-hidden` для контента вне открытого списка и его реакция на динамические вставки;
   связки name/label/description («Label in Name» — видимый текст входит в имя).
7. **Среда важна**: щёлкающие последовательности событий (mousedown→focus→mouseup→click) вместо `el.click()`; учёт таймеров
   (long-press, отложенные открытия); прогон одних и тех же сценариев в jsdom **и** в реальном браузере (Ariakit: `*.jsdom.test.ts` против браузерных);
   шимы PointerEvent для jsdom (`installPointerEvent`-аналог — `__init-event`, `dispatch-without-pointer-event`).
8. **Логика без DOM**: store-тесты Ariakit (`combobox-store.test.ts`: алиасы состояний, синхронизация связанных store, реакция на смену элементов)
   — поведение машины состояний проверяется быстро и детерминированно, без клавиатуры вообще.

---

## 4. Что адаптировать под `$mol_test` (реактивные классы + view.tree, свои node/web бандлы)

### 4.1 Общий каркас: «conformance-suite как функция-генератор тестов»

Главная идея всех трёх библиотек — **тесты-контракты пишутся один раз и вызываются одной строкой на компонент**,
с опциями `requiredProps` / `disabledTests` / `extraTests` / `getTargetElement`. Это полностью переносимо в `$mol_test`:

```ts
// mol_conformant.ts (скетч DSL)
namespace $.$$ { }

export class $mol_eve_conformant extends $mol_object {
  static run( opt: $mol_eve_conformant_options ) {
    $mol_test( `${opt.name}: renders without errors`, () => { ... } )
    $mol_test( `${opt.name}: root element contract`, () => { ... } )
    // ... остальные конформанс-тесты, кроме opt.disabled_tests
    for ( const extra of opt.extra_tests ?? [] ) extra( opt )
  }
}

// в тесте компонента:
$mol_eve_conformant.run({
  name: 'EveButton',
  Class: $eve_button,
  root_tag: 'button',
  required_props: { label: () => 'Ok' },
  disabled_tests: [ 'static_classnames' ],
})
```

Прямые аналоги из Fluent/MUI, переосмысленные под $mol:

| Fluent/MUI | $mol-аналог |
|---|---|
| `exports-component` / `name-matches-filename` / `exported-top-level` | реестр view.tree: класс `Foo` в `foo.view.tree` обязан совпадать с именем файла/пространством имён (`$eve_foo`), экспорт из индекса пакета DS |
| `component-renders` + `requiredProps` | монтирование: `const dom = new $eve_foo().dom_node_actual()` через хелпер `mount(Class, props)`; рендер не бросает, DOM-узел построен |
| `component-has-root-ref` / `primary-slot-gets-native-props` | root-контракт: `dom_node_actual().tagName`, `dom_node_actual()` = то, что видит `$mol_wire`-автор; проверка куда уходят `attr()/class()/style()` из view.tree (root vs `sub/`) |
| `component-handles-classname` / preserves defaults | для $mol: пользовательские классы/атрибуты из внешнего `attr()` **дополняют**, а не перетирают классы вида (`$mol_dom_render_classes`) |
| `component-has-static-classnames-object` (fui-Comp__part) | договор на имена классов Eve (`eve-button`, `eve-button__icon`): либо статический словарь вида, либо конвенция `Field__part`; тест «каждый part-класс реально есть в DOM» |
| omits-size-prop / «props не текут в DOM» | проверка «не-компонентные» атрибуты не попадают в `dom_node_actual().attributes` (только явно разрешённые из `attr()` в view.tree) |
| `consistent-callback-names/args` | соглашение по API вида: `event_click()(data)`, `event_change()(value)`; проверка сигнатур — компилируемым тестом типов (tsc-based, как MUI moduleAugmentation) |
| `themeDefaultProps`/`themeStyleOverrides` | тест «глобальная тема/tokens подхватываются через $mol_theme/хук и переопределяются локально» — прогнать один suite для всех, кто читает токены |
| MUI `componentProp`/`slotsProp` | подмена под-вью (свойство `sub/` может быть переопределено) — «кастомный слот получает свойства и классы» |
| gallery-style `ComponentConformance.test.tsx` (glob) | финальный «meta-тест»: скрипт обходит все `*.view.tree` пакета и для каждого без исключения вызывает conformance-suite (нельзя забыть подключить) |

Практические правила переноса:
- **Тесты-генераторы живут в общем модуле** (`eve-test-conformance`), каждый компонентный `*.test.ts` вызывает suite одной строкой;
  `disabled_tests` — белый список исключений, спорные исключения с комментарием (у MUI это `skip`, у Fluent `disabledTests`).
- **Ошибка = руководство**: у Fluent каждое падение кидает шаблон «что сломалось и как чинить» (`defaultErrorMessages`) —
  для DS это сильно снижает стоимость: разработчик компонента не обязан знать все 15 контрактов.
- **Meta-тест по glob** дешевле, чем инструкции/линты: отсутствие suite в файле = падение общего теста.

### 4.2 Категорийные поведенческие suites

Поведение в $mol разделяем на 2 уровня (это буквально модель Ariakit «store-тесты + DOM-тесты»):
1. **Логика (node-бандл `$mol_test`)**: машины состояний/сторы компонентов (checked/список активных/открытие-закрытие) —
   детерминированные, без DOM: «default читается один раз», «controlled не меняет value», «disabled игнорирует событие»,
   «typeahead-буфер сбрасывается по таймауту», «навигация пропускает disabled» (как `*-store.test.ts` у Ariakit).
2. **DOM-поведение (web-бандл)**: клавиатура/фокус/aria — только там, где есть браузер.

Предлагаемые категорийные suites (функции, как `describeConformance`, только поведенческие):
- `$eve_tests_action(Class)` — клик/Enter/Space, disabled/disabledFocusable, «фокус не активирует», «отмена pointer».
- `$eve_tests_toggle(Class)` — default/controlled/uncontrolled матрица, onChange-пейлоад, триггеры.
- `$eve_tests_field(Class)` — ввод/readonly/invalid/required, label↔control связка, autofocus, порядок табуляции.
- `$eve_tests_overlay(Class)` — open/close всевозможными путями, Escape-иерархия, возврат фокуса, клик вне, portal-vs-inline.
- `$eve_tests_collection(Class)` — стрелки/Home/End/PageUp/Down, typeahead, пропуск disabled, roving tabindex, выбор.
- `$eve_tests_combo()` / `$eve_tests_form()` / `$eve_tests_table()` — тяжёлые: controlled-варианты, multiselect, форма, live-анонсы, perf-стресс.

А для них — **свои сценарные хелперы** (аналог `@react-aria/test-utils` и `@ariakit-test`): `mount()`, `press(el, 'ArrowDown')`,
`click()`, `focus_next()` и т.д., где `press` шлёт **реальные KeyboardEvent-последовательности** (как Ariakit: включая
norm-поведение Tab через `getNextTabbable`, клик = mousedown→focus→mouseup→click), а не `dispatchEvent(new Event('click'))`.
В web-бандле — happy-dom/jsdom как минимум, плюс отдельный прогон тех же сценариев в реальном браузере (Playwright) для EVE.

### 4.3 a11y в условиях без React

- Статический контракт делает 80% работы: корректные role на root-узлах из view.tree (`attr(): { role: 'button' }`),
  aria-атрибуты в kebab-case, связка label/helper ↔ control (id-генерация), `aria-expanded`/`aria-controls` у оверлеев,
  `aria-disabled` + таб-стоп у «disabledFocusable»-аналогов. Всё это проверяется **конформанс-тестом по DOM** (assert по атрибутам) без axe.
- Axe-прогон — отдельным слоем (как MUI `test/regressions/a11y`): скриншот/отчёт по WCAG-матрице «компонент → критерии»
  (`criteriaSuites`-идея с явными `skipCriteria`) — держать такую матрицу в репозитории Eve как документ+тест.
- Сценарные a11y-тесты в духе React Aria (live-анонсы, aria-hidden маскировка, aria-activedescendant) — только для тяжёлых
  (select/combobox/table) и только в web-прогоне.

### 4.4 Пирамида по стоимости (что обязательно включать)

1. **На каждый компонент (без исключений)**: conformance-suite §4.1 + смоук-рендер + категорийный поведенческий suite (§4.2).
2. **По категориям**: toggle/field/overlay/collection suites, WCAG-ядро (name/role/value, порядок фокуса, «нет trap»).
3. **Только для тяжёлых (select/form/table/combobox)**: controlled-матрицы, typeahead/навигация полного APG-набора,
   live-анонсы, shadow-DOM, форма/submit, e2e в реальном браузере, VR-скриншоты, бенчмарки и bundle-size.
4. **Инфраструктура DS**: meta-тест «все view.tree прошли suite», компилируемые тесты типов API, матрица WCAG-CI, scorecard.

### 4.5 Чего НЕ переносить
- React-специфику: ref-forwarding (в $mol это просто контракт root-узла), displayName, `component`-prop, Emotion-совместимость.
- Тесты «компонент не падает при рендере с любыми пропсами» в стиле fuzz — низкая ценность против стоимости.
- Слепое копирование 6000-строчных тест-файлов: у Fluent/MUI много дублей по-вариантам; для Eve важнее **suite-генераторы**
  и таблицы сценариев «модальность × состояние», а не перечисления вручную.

---

## Ссылки

- Fluent conformance: https://github.com/microsoft/fluentui/tree/master/packages/react-conformance
  (`src/defaultTests.tsx`, `src/isConformant.ts`, `src/types.ts`, `src/defaultErrorMessages.tsx`), README пакета описывает подключение;
- Fluent griffel-conformance: https://github.com/microsoft/fluentui/tree/master/packages/react-components/react-conformance-griffel
- Fluent примеры: `.../react-button/library/src/components/Button/Button.test.tsx`, `.../react-switch/.../Switch.test.tsx`,
  `.../react-combobox/.../Combobox.test.tsx`, `.../react-menu/.../Menu.test.tsx`;
- Fluent уровни: `apps/vr-tests-react-components`, `apps/perf-test-react-components`, `packages/a11y-testing`,
  `.github/workflows/bundle-size.yml`, `packages/react/src/components/ComponentConformance.test.tsx`;
- MUI conformance: `packages/mui-material/test/describeConformance.ts`, пакет `@mui/internal-test-utils` (`describeConformance.d.ts` — полный `fullSuite`),
  примеры: `packages/mui-material/src/{Button,Select,TextField,Table}/…test.js`;
- MUI уровни: https://github.com/mui/material-ui/tree/master/test (`regressions` + `regressions/a11y/{axe.ts,criteriaSuites.mjs}`, `moduleAugmentation`, `benchmark`, `bundle-size`, `e2e`);
- React Aria test-utils: https://github.com/adobe/react-spectrum/tree/main/packages/@react-aria/test-utils
  (README; `src/{user,combobox,tabs,dialog,table,menu,listbox,select,tree,gridlist}.ts`), доки `packages/dev/s2-docs/pages/react-aria/*.mdx` и `docs/contributing/testing.md`;
- React Aria тесты: https://github.com/adobe/react-spectrum/tree/main/packages/@adobe/react-spectrum/test (`combobox/ComboBox.test.js` и др.);
- Ariakit: https://github.com/ariakit/ariakit/tree/main/packages/ariakit-test (press/click/type/query/waitFor, `*.jsdom.test.ts` — прогоны в разных средах),
  store-тесты `packages/ariakit-components/src/*/*-store.test.ts`.
