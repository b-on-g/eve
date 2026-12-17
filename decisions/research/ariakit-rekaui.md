# Ariakit vs Reka UI — поведенческие абстракции для ui-kit на $mol (дизайн-система Eve)

Исследование по исходникам:
- Ariakit: github.com/ariakit/ariakit, ветка `main` (декабрь 2026). Пакеты: `@ariakit/react` (MIT), `@ariakit/solid` (experimental), `@ariakit/tailwind` (experimental). Важно: `packages/` — MIT, доки/рецепты в `app/` — proprietary (Ariakit Plus). Сайт ariakit.com (доки) в момент исследования недоступен по сети, данные — по исходникам и README.
- Reka UI: github.com/unovue/reka-ui, **дефолтная ветка `v2`** (не `main`!). `packages/core` — сама библиотека, Vue 3. Доки reka-ui.com из сети не отдаются, данные — по исходникам v2.
- Скачанные для анализа исходники: `./ariakit-src/` (сторы и компоненты Ariakit).

Архитектурная новинка Ariakit (актуально на 2026): ядро сторов вынесено в **framework-agnostic** пакеты
`ariakit-store` + `ariakit-components` (чистые TS-фабрики `createXStore`), поверх —
`ariakit-react-components` (React), `ariakit-solid-*` (Solid, experimental). Т.е. поведение уже отделено
от фреймворка и полиморфизма — удобный ориентир для «переложения на $mol».

Trae AI: https://trae.ai?source=msft_2328191933235850653

---

## 1. Ariakit — полный список компонентов и абстракций

Общая форма API каждого виджета: `createXStore` / `useXStore` (стор), `useX` (hook → props),
`X` (компонент), `XProvider` (контекст), `X*` (compound-части, смонтированные через контекст).
Все компоненты полиморфны: проп `render={<button />}` + `wrapElement` (обернуть DOM-элемент
Portal/Context), базовый слой — `Role`.

### 1.1 Платформенный слой (утилиты)

| Компонент | Суть поведения | Ключевые состояния/пропсы |
|---|---|---|
| **Role** | Полиморфный абстрактный элемент: `<Role render={<button />}>`, статические `Role.button`, `Role.div`, ... (список элементов из `@ariakit/components/role`). Пустой контейнер полиморфии (`useRole` = identity). | `render`, `wrapElement` |
| **Command** | Role + «элемент, активируемый кликом»: корректная клавиатурная активация на нестандартных элементах. | `clickOnEnter`, `clickOnSpace` (по умолчанию клик через пробел/enter на ролевых кнопках) |
| **Focusable** | Role+Command + полная семантика фокусируемого элемента. | `disabled` (ставит **`aria-disabled`**, а не `disabled`!), `focusable` (вкл/выкл фичи на ненативных элементах), `autoFocus`, `accessibleWhenDisabled` (disabled остаётся в порядке фокуса — практика APG), `onFocusVisible` (программный эквивалент `data-focus-visible`), `focusOnHover` (у частей), `data-focus-visible`/`data-active-item` атрибуты для стилизации |
| **Group** | Роль `group` + `GroupLabel` (связывает label с группой через контекст). | — |
| **Heading** | `h1..h6` с авторазмером уровня по вложенности (`HeadingLevel` задаёт базовый уровень). | уровень наследуется |
| **Separator** | `role="separator"` с orientation. | `orientation` |
| **VisuallyHidden** | Скрытый визуально, доступен скринридеру. | — |
| **Button** | Роль button. | — |
| **Portal** | Портал DOM-узла (и его контекста) в `document.body`/цель. | `portalElement`, `preserveTabOrder` (Tab заходит/выходит из портала по порядку), `updatePosition` |
| **FocusTrap** / **FocusTrapRegion** | Ловушка фокуса (для модалок и region). | авто-возврат фокуса, используется внутри Dialog |
| **Store** | `useStore`, `useStoreState(store, key \| selector)` — подписка на стор с селекторами; `useStoreProps` — синхронизация controlled-пропсов; `useStoreStateObject`. | — |

### 1.2 Composite — ядро «одна таб-остановка»

**Composite** — контейнер навигации стрелками (roving tabindex **или** `aria-activedescendant`).
Части: `Composite` (контейнер), `CompositeItem`, `CompositeGroup`, `CompositeGroupLabel`,
`CompositeRow` (2D-сетки), `CompositeSeparator`, `CompositeHover` (мышь двигает активный элемент),
`CompositeInput` (инпут внутри композита), `CompositeContainer`, `CompositeTypeahead`
(буквенный поиск по айтемам), `CompositeOverflow` + `CompositeOverflowDisclosure`
(скрытые overflow-айтемы → кнопка «ещё»), `CompositeRenderer` (работа с виртуализацией/деревом
items вне монтирования).

Ключевые состояния стора (`CompositeStore`):
- `activeId: string | null | undefined` — активный элемент; `null` = сам контейнер (участвует в порядке стрелок); `undefined` = «не задан, выберется первый enabled».
- `moves: number` — счётчик вызовов `move(id)`; сигнал «фокус реально двигался» (не срабатывает при `setActiveId`).
- `virtualFocus` — `aria-activedescendant`-режим: DOM-фокус остаётся на контейнере (инпуте), активный айтем получает виртуальный фокус (`data-active-item`). Ключ для Combobox/Select.
- `orientation: "both" | "horizontal" | "vertical"` — какие стрелки работают.
- `focusLoop: boolean | Orientation` — замкнутая навигация (по строке/колонке/всему).
- `focusWrap: boolean | Orientation` — переход в следующую строку/колонку (2D).
- `focusShift: boolean` — при недоступном следующем айтеме сдвиг к предыдущему в новой строке (2D).
- `rtl` — инверсия next/prev (сам `dir="rtl"` ставится отдельно).
- `compositeElementInFocusOrder` (бывш. `includesBaseElement`) — контейнер как «нулевой» пункт в порядке стрелок.
- коллекция айтемов: `items` (зарегистрированные), `renderedItems` (в DOM-порядке), `registerItem`, `renderItem`, `item(id)`; у айтема: `disabled`, `rowId`, `children`/`typeaheadText` (текст для typeahead).
- функции навигации: `move(id)` (фокус!), `setActiveId` (без фокуса), `next/previous/up/down({skip})`, `first/last` — все **возвращают id**, ничего сами не двигают (перелагаемо как чистые функции!).

Прочие Composite-производные:
- **Tab** (`Tab`, `TabList`, `TabPanel`) — Composite + `selectedId` (выбранная вкладка ≠ активная), `selectOnMove`, `dimmed`-айтемы, отдельная коллекция `panels` (каждая панель привязана к `tabId`), `orientation`, `focusLoop`. Режимы: вкладки с автовыбором при навигации и без.
- **Toolbar** (`Toolbar`, `ToolbarItem`, `ToolbarInput`, `ToolbarContainer`, `ToolbarSeparator`) — Composite с ориентацией; внутри может быть Popover/Select и т.п.
- **Tag** (новый) — Composite для tag-input: `Tag`, `TagList`, `TagLabel`, `TagValue`, `TagValues`, `TagInput`, `TagControl`, `TagRemove`; стор: `value`, `values[]`, `addValue/removeValue`, input/label элементы.

### 1.3 Disclosure / Dialog / Popover / Hovercard («цикл открытости»)

**Disclosure** — базовое «раскрыть/скрыть» (Disclosure, DisclosureContent).
Стор `DisclosureStore`:
- `open` — видим ли контент; `mounted` — «смонтирован ли» (= open || animating), `animated: boolean | number`, `animating` — ждёт конца CSS-анимации/таймаута перед размонтированием (внутренний аналог Presence).
- `contentElement`, `disclosureElement` — связка триггер↔контент (не только логика, но и DOM).
- функции: `setOpen (SetState: value | updater)`, `show`, `hide`, `toggle`, `setContentElement`, `setDisclosureElement`.
- **Механизм перехвата закрытия**: `unstable_onHideRequest(handler)` / `unstable_requestHide(hide)` — цепочка middleware: любой hide проходит через зарегистрированные хендлеры, каждый может «пропустить дальше» или отменить (запрос на закрытие диалога можно перехватить → «вы уверены?» без подъёма состояния). Хендлеры наследуются связанными сторами (`store`, `disclosure`, `popover`, `combobox` опции) — срабатывает на верхнем.
- controlled/uncontrolled: `open` + callback `setOpen` + `defaultOpen`; связка сторов через опцию `store` (полный синк, `mergeStore`) или `disclosure` (синк без element-состояний).

**Dialog** (`Dialog`, `DialogDisclosure`, `DialogBackdrop`, `DialogDismiss`, `DialogHeading`, `DialogDescription`, `DialogProvider`) = Disclosure + стратегия модальности:
- пропсы: `modal` (true — клики снаружи не закрывают? нет: modal = блокировка взаимодействия снаружи + aria-modal; non-modal — Popover-стиль), `backdrop` (boolean | callback | отдельный элемент), `portal` + `portalElement`, `preserveTabOrder`, `hideOnEscape` (boolean|callback), `hideOnInteractOutside` (boolean|callback), `getPersistentElements` (элементы, с которыми можно взаимодействовать при модалке — для селектов внутри), `preventBodyScroll`, `autoFocusOnShow` (boolean|callback на элемент), `autoFocusOnHide`, `initialFocus`, `finalFocus`, `onClose` (cancelable событие; preventDefault = запрет закрытия), `unstable_treeSnapshotKey`, `unstable_wrapperElement`.
- внутренности (`dialog/utils/`): `disableTree`/`markTreeOutside`/`disableAccessibilityTreeOutside` (дерево снаружи), `use-hide-on-interact-outside`, `use-nested-dialogs` (вложенные диалоги: Escape/клик закрывают только верхний, стек `open-dialogs`), `use-prevent-body-scroll`, `use-escape-close`, `use-root-dialog`, `is-focus-trap`, `__auto-focus-selector`, `walk-tree-outside`.
- `DialogStore` = `DisclosureStore` (это буквально alias).

**Popover** (`Popover`, `PopoverAnchor`, `PopoverArrow`, `PopoverDisclosure`, `PopoverDisclosureArrow`, `PopoverDismiss`, `PopoverHeading`, `PopoverDescription`) = Dialog + позиционирование (popper-подобное):
- стор: `placement` (top/bottom/left/right ± -start/-end), `currentPlacement` (фактическое после flip), `anchorElement`, `popoverElement`, `arrowElement`, `render()` (пересчёт позиции), `unstable_placing` («позиция ещё не устоялась»).
- пропсы позиционирования: `gutter` (отступ от якоря), `shift` (сдвиг вдоль якоря), `flip` (boolean | строка fallback-плейсментов), `slide`, `overlap`, `sameWidth` (CSS `--popover-anchor-width`), `fitViewport` (`--popover-available-width/height`), `arrowPadding`, `overflowPadding` (число|по сторонам), `getAnchorRect(anchor) => DOMRect` (свой якорь — контекстное меню, popover по выделению), `updatePosition({updatePosition})` (перехват расчёта), `hideWhenAnchorHidden` (скрылся якорь => закрыть), `fixed` (position: fixed), `wrapperProps`.
- позиция отдаётся в CSS-переменные, т.е. логика/стили разделены.

**Hovercard** (`Hovercard`, `HovercardAnchor`, `HovercardArrow`, `HovercardDisclosure`, `HovercardDismiss`, `HovercardHeading`, `HovercardDescription`) = Popover + поведение наведения:
- стор: `timeout`, `showTimeout`, `hideTimeout`, `autoFocusOnShow`.
- утилиты `polygon.ts` — «safe triangle» путь мыши между якорем и карточкой (не закрывать, пока курсор движется к карточке), `__scroll-hover`, `__hovercard-trigger` (обвязка триггера).

**Tooltip** (`Tooltip`, `TooltipAnchor`, `TooltipArrow`, `TooltipProvider`) = Hovercard +:
- стор: `type: "label" | "description"` (aria-labelledby vs aria-describedby), `skipTimeout` (после скрытия — пауза до следующего показа), `hideOnHover` (курсор на тултип — скрывать), наследует `timeout/hideTimeout/touch: ...`; глобальный стор `__global-store` (один тултип на странице менеджится глобально).

### 1.4 Menu / Menubar

**Menu** (`MenuButton`, `MenuList`/`Menu`, `MenuItem`, `MenuItemCheck`, `MenuItemCheckbox`, `MenuItemRadio`, `MenuItemGroup`... `MenuGroup`, `MenuGroupLabel`, `MenuSeparator`, `MenuArrow`, `MenuAnchor`, `MenuDismiss`, `MenuHeading`, `MenuDescription`):
- `MenuStore` = Composite + Hovercard(режимы показа) + Select-подобные `values` для item-checkbox/radio (`values: Record<string, string|boolean>`, `setValue(name, value)`) + `initialFocus: "container" | "first" | "last"`.
- связи: `parent?: MenuStore` (подменю: стрелка вправо открывает, влево/Escape — закрывает только текущий уровень), `menubar?: MenuBarStore`, `combobox?: ComboboxStore` (комбобокс внутри меню), `hideAll()` — закрыть всю цепочку.
- `MenuItemCheckbox`/`MenuItemRadio` — отметки внутри меню (item-level selection через `values`).

**Menubar** (`Menubar`, `MenubarProvider`, ...`MenuBarStore`): приложенческие меню строкой; горизонтальный Composite меню-кнопок: стрелки переключают меню, каждое меню — вложенный `MenuStore`; автопоказ при наведении после первого открытия.

### 1.5 Select / Combobox / Form

**Select** (`Select`, `SelectAnchor`, `SelectLabel`, `SelectValue`, `SelectList`/`SelectPopover`, `SelectItem`, `SelectItemCheck`, `SelectItemSelected`, `SelectGroup`, `SelectGroupLabel`, `SelectRow`, `SelectSeparator`, `SelectArrow`, `SelectDismiss`, `SelectHeading`, `SelectRenderer`):
- `SelectStore` = Composite + Popover; состояние: `value: string | string[]`, `setValueOnMove` (**«выбор следует за фокусом»** — значение меняется при каждом move), `virtualFocus` (дефолтно true для select? — используется для акт. дескрайбера), `labelElement`, `selectElement`, `listElement`; связка `combobox?: ComboboxStore` (Select+Combobox — селект с поиском), items несут `value?: string`.

**Combobox** (`Combobox`, `ComboboxLabel`, `ComboboxInput`, `ComboboxInputValue`, `ComboboxValue`, `ComboboxCancel`, `ComboboxDisclosure`, `ComboboxList`, `ComboboxPopover`, `ComboboxItem`, `ComboboxItemCheck`, `ComboboxItemSelected`, `ComboboxItemValue`, `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxRow`, `ComboboxSeparator`, `ComboboxHeading`, `ComboboxAnchor`, `ComboboxDismiss`, `ComboboxSelect`, `ComboboxSelectArrow`, `ComboboxSelectLabel`, `ComboboxSelectedValue`, `ComboboxRenderer`):
- `ComboboxStore` = Composite + Select-values; ключевые состояния: `inputValue` (текст фильтра), `value` (текст инпута при move), `activeValue` (value активного айтема), `selectedValue: string | string[]`, `selectOnMove`, `resetValueOnSelect`, `resetValueOnHide`, `moveAutoFocus`? — реализован через `virtualFocus`+`compositeElementInFocusOrder`; `inputElement`, `labelElement`, `selectElement`, `selectLabelElement`; связи: `tag?: TagStore`, `select?: SelectStore`.
- отдельные части `ComboboxItemValue`/`ComboboxSelectedValue`/`ComboboxInputValue` — рендер только значения (для кнопки селекта, автоподстановки и пр.).

**Form** (`Form`, `FormField`, `FormControl`, `FormInput`, `FormLabel`, `FormDescription`, `FormError`, `FormGroup`, `FormGroupLabel`, `FormCheckbox`, `FormRadio`, `FormRadioGroup`, `FormPush`, `FormRemove`, `FormReset`, `FormSubmit`):
- `FormStore` = Collection (поля/лейблы/описания/ошибки — `FormStoreItem.type: "field"|"label"|"description"|"error"|"button"`, связка по `name`) + состояние формы: `values`, `errors` (deep map, у поля может быть несколько сообщений), `touched`, `valid`, `validating`, `submitting`, `submitSucceed`, `submitFailed` (счётчики).
- функции: `getValue/setValue(name, value|updater)`, `pushValue/removeValue` (массивы — `FormPush/FormRemove`), `getError/setError`, `getFieldTouched/setFieldTouched`, `onValidate(cb) => unsub`, `onSubmit(cb) => unsub`, `validate(): Promise<boolean>`, `submit(): Promise<boolean>`, `reset()`.
- Связка control ↔ label ↔ description ↔ error автоматическая (aria-describedby/labelledby собираются по name).

**Radio** (`Radio`, `RadioGroup`, `RadioGroupLabel`) — Composite-подобная группа радио: `RadioStore` (value, setValue, items), стрелки двигают+выбирают.
**Checkbox** (`Checkbox`, `CheckboxCheck`, `CheckboxProvider`) — `CheckboxStore`: `value: boolean | "mixed"`, `setValue`, `checked` context для `CheckboxCheck`.

---

## 2. Ядро/абстракции Ariakit и переложение на $mol

### 2.1 Ядро (framework-agnostic)

1. **Store** (`@ariakit/store`): реактивный объект состояния.
   - `getState(): S`, `setState(key, value | updater)`, `subscribe(keys, cb)`, `sync(keys, cb)` (запуск сразу + подписка), `batch`, `setup(store, init)` (ленивая регистрация sync'ов с автодизпоузом).
   - Составные сторы: `createStore(initialState, parent1, parent2...)` — **наследование/слияние сторов** (`mergeStore`, `omit(store, keys)`) — так Disclosure→Dialog→Popover→Hovercard→Tooltip/Menu наращиваются слоями.
   - Контролируемость: `defaultValue(props.x, syncState?.x, props.defaultX, fallback)` — приоритет: явный проп → состояние связанного стора → default → дефолт; `StoreProps.store` — «связанный» стор с общим состоянием; `throwOnConflictingProps` — защита от `store` + `defaultX` одновременно. React-слой добавляет `useStoreProps` (синхронизация `value`/`setValue`-пропсов) и `useStoreState(store, key|selector)` с мемоизацией по селектору.
2. **Collection** — регистрация айтемов (`registerItem` → unsubscribe, DOM-порядок `renderedItems`, `item(id)`), включая «управляемые»/«рендеренные» айтемы (виртуализация, `CollectionRenderer`).
3. **Composite store** — см. §1.2: роуинг-навигация как чистые функции id→id, активный элемент, moves.
4. **Disclosure store** — жизненный цикл открытости: `open → animating → mounted`, + middleware закрытия (`onHideRequest`).
5. **Позиционирование** — вынесено в пропсы `Popover` и реализовано внутри через поппер-подобный движок с CSS-переменными (`--popover-anchor-width`, `--popover-available-width/height`, `--popover-overflow-padding`), `getAnchorRect`/`updatePosition` — точки расширения (контекстное меню, popover по выделению текста, textarea-комбобокс).
6. **Слои диалога** — модальность, портал, портальный tab order, бэкдроп, блокировка скролла, дерево снаружи (aria-hidden + inert-подобное отключение), стек вложенных диалогов, Escape-цепочка на верхний диалог.
7. **Полиморфизм** — `createHook`/`createComponent`/`createDialogComponent`, `render`/`wrapElement` (`@ariakit/react-utils`): поведение в hook'е, тег — деталь.

### 2.2 Что переносить в $mol-стиль

| Абстракция Ariakit | $mol-выражение |
|---|---|
| Store (`getState/setState/subscribe`, селекторы) | объект с методами-свойствами: геттер-сеттер в одном канале `open(next?) -> value` + `$mol_mem` для кэша; авто-подписки `$mol_wire` заменяют `subscribe/sync` (слоистые связки сторов → вложенные методы-компоненты либо mixin-классы) |
| controlled/uncontrolled (`value`/`setValue`/`defaultValue`) | канал `$mol`-подхода: `value(next?)` — если у наследника метод переопределён как «источник истины» (или `value_arg()`/`value_state()`), базовый класс дергает только канал; `default_open()` = инициализация из `$mol_state_arg`/конфига |
| Связка сторов (`store` option, `mergeStore`) | наследование классов + «дочерние» объекты-аксы (`popover_store()`); `omit(...)` ≈ не подтягивать DOM-поля родителя |
| `Disclosure` open/mounted/animating | 3 реактивных поля + watcher на transitionend/таймаут (прямой аналог `animated: boolean \| number`) — класть в базовый `$mol_openable` |
| `onHideRequest` middleware | канал «запроса закрытия» с цепочкой обработчиков: `hide_request(handler)`; в $mol — событие `$mol_wire`-сигнала с флагом «запрещено» либо последовательность `before_hide()`-хуков в классе |
| Collection (DOM-порядок, registerItem) | массив `items()`, auto-детекция через `$mol_wire` при рендере айтема (регистрация в `sub?`); сортировка по DOM для типа/таб-порядка |
| Composite store (activeId, moves, next/prev/up/down, focusLoop/Wrap/Shift, rtl, orientation) | ядро `$mol_focus_ring` (роуинг): `active_id()`, `moves()`, чистые `next_id()`, `prev_id()`, `up_id()`, `down_id()`; флаги `focus_loop()`, `focus_wrap()`, `focus_shift()`, `rtl()`, `orientation()`; переключение `tabindex` + один tab-stop |
| virtualFocus (aria-activedescendant) | режим `virtual_focus()`: фокус остаётся на контейнере, `aria-activedescendant` выставляется из `active_id()`; обязателен для комбобокса |
| «Выбор следует за фокусом» (`setValueOnMove`, `selectOnMove`) | bool-канал `value_on_move()` у селекта/комбобокса: подписка на `moves()` обновляет `value()` |
| typeahead | модуль-мixin `typeahead`: буфер символов + таймаут (по данным `typeahead_text()` айтемов) |
| Focusable: `aria-disabled`, `accessibleWhenDisabled`, `onFocusVisible`, `autoFocus` | базовый `$mol_focusable`: канал `disabled()` ставит `aria-disabled` (не атрибут disabled!); `focusable()`, `accessible_when_disabled()`, детект «фокус клавиатурой» → `data-focus-visible` |
| Dialog: modal/backdrop/portal/preventBodyScroll/hideOnEscape/hideOnInteractOutside/getPersistentElements | `$mol_dialog` поведенческий класс: `modal()`, `backdrop()`, `portal()`, `prevent_body_scroll()`, `hide_on_escape()`, `hide_on_interact_outside()`, `persistent_elements()`; стек вложенных диалогов — глобальный стек модуля |
| Focus trap + initialFocus/finalFocus/autoFocusOnShow(autoFocusOnHide) | модуль `$mol_focus_trap` (ловушка + возврат фокуса — `finalFocus()`), используемый и для «region» |
| Popover позиционирование (gutter/shift/flip/slide/overlap/sameWidth/fitViewport/overflowPadding/getAnchorRect/updatePosition/hideWhenAnchorHidden) | отдельный `$mol_popper`-движок: входы `anchor_rect()`, `placement()`, `gutter()`..., выход `current_placement()` + координаты; точки расширения `anchor_rect()` (контекстное меню = rect мыши-клика) и `update_position()` |
| `rendered`-signal / `unstable_placing` | сигнал «позиция пересчитана» (канал `placed()`), чтобы скролл-into-view/фокус ждали устоявшуюся позицию |
| Polygon-hover (Hovercard) | модуль поведения наведения с «safe triangle»: `hover_show()/hover_hide()` с таймаутами и `grace_area()` |
| Tooltip глобальный тултип-стек, `skipTimeout`, `type: label\|description` | глобальный синглтон «один активный тултип»; `tooltip_type()` → способ связки с таргетом |
| Escape-цепочка вложенных попапов, `hideAll()`, `parent` в Menu | стек открытых попапов модуля: `hide_top()`, связи `parent()` для сабменю |
| Menu `values`/`setValue` (checkbox/radio items), `initialFocus` | словарь состояний пунктов `values()`, `initial_focus()` |
| Form store: values/errors/touched/validate/submit + счётчики | `$mol_form`-ядро: `values()`, `errors()`, `touched()`, асинхронные `validate()`/`submit()`, поля — объекты с `name`; связка label/error/description автоматом |

### 2.3 Поведенческие сценарии, которые стоит зафиксировать как «примитивы» Eve UI Kit

1. **Роуинг-фокус** (Composite): одна таб-остановка, стрелки, `focusLoop/Wrap/Shift`, 2D через `rowId`, активный ≠ выбранный (activeId vs selectedId в Tab).
2. **Виртуальный фокус** — для списков с поиском и селектов.
3. **Жизненный цикл открытости** (open/mounted/animating + перехват закрытия).
4. **Слоистость попапов**: Disclosure → Dialog → Popover → Hovercard → Tooltip/Menu (наследование = слои поведения).
5. **Позиционирование с точками расширения** (`getAnchorRect`, `updatePosition`).
6. **Поведение disabled** — `aria-disabled` + фокусируемость.
7. **Typeahead**, **«выбор следует за фокусом»**, **мышь двигает активный элемент**.
8. **Триггер↔контент** связка через DOM-элементы в сторе (для aria-связок и позиционирования).

---

## 3. Reka UI (v2, Vue-порт Radix) — полный список

Устройство: `packages/core/src/<Widget>/<Widget><Part>.vue` + `index.ts` (barrel) + `story/`
(Histoire-сторисы). Compound-компоненты = один файл на часть, контекст через `createContext`
(provide/inject, «scoped» без явных провайдеров — контекст создаётся лениво),
`useForwardExpose/useForwardProps/useForwardRef`, v-model через `useControllableModel`
(важно: root, смонтированный с `modelValue`, — контролируемый навсегда; смонтированный без —
работает локально и «забирает назад» непринятое родителем значение).
`useSingleOrMultipleValue` — тип `modelValue: string | string[]` для single/multiple.

### 3.1 Слои-примитивы (движок)

| Слой | Файлы | Суть |
|---|---|---|
| **Primitive** | `Primitive.ts`, `Slot.ts`, `usePrimitiveElement.ts` | Базовый элемент с `asChild` (Slot): полиморфизм через композицию |
| **Collection** | `Collection.ts`, `collectionOrder.ts` | Регистрация айтемов + порядок по DOM (для роуинга и порядка Tab) |
| **Presence** | `Presence.ts`, `usePresence.ts` (+`useStateMachine`) | Держит контент смонтированным до конца **exit-анимации** (слушает animationend/transitionend + таймаут fill-mode) — аналог `animated/animating/mounted` |
| **Popper** | `PopperRoot/Anchor/Content/Arrow`, `PopperContentContext.ts` | Позиционирование: `side`, `sideOffset`, `sideFlip`, `align`, `alignOffset`, `alignFlip`, `fallbackAxisSideDirection`, `avoidCollisions`, `collisionBoundary`, `collisionPadding`, `arrowPadding`, `sticky: 'partial'|'always'`, `hideWhenDetached`, `updatePositionStrategy` |
| **DismissableLayer** | `DismissableLayer.vue`, `DismissableLayerBranch.vue`, `context.ts` | Слой «кликов мимо»: события `pointerDownOutside`, `focusOutside`, `interactOutside`, `escapeKeyDown`, `dismiss`; `disableOutsidePointerEvents`; стек слоёв (`layersWithOutsidePointerEventsDisabled`), учёт нескольких documents и exit-анимаций (слой ниже получает Escape во время закрытия верхнего) |
| **FocusScope** | `FocusScope.vue`, `stack.ts` | Ловушка фокуса: `trapped`, `loop`, события `mountAutoFocus`/`unmountAutoFocus` (cancelable), пауза стека для вложенных scope'ов |
| **FocusGuards** | `FocusGuards.vue` | Таб-гарды для портала |
| **Teleport** | `Teleport.vue` | Портал (`to`, `defer`, `disabled`) |
| **VisuallyHidden** | `VisuallyHidden.vue`, `VisuallyHiddenInput(.vue/_Bubble)` | Скрытые контролы и баблинг событий нативных инпутов (для форм) |
| **RovingFocus** | `RovingFocusGroup/Item`, `useRovingFocusItem.ts`, `utils.ts` | Роуинг-tabs: `orientation`, `loop`, `currentTabStopId` (одна tab-остановка); ядро для Toolbar/Menu-контента/Calendar и пр. Упрощён относительно Ariakit Composite (нет 2D, нет virtualFocus) |
| **ConfigProvider** | `ConfigProvider.vue` | `dir`, `locale`, `nonce` (CSP), управление скроллом body |
| **Viewport** | `Viewport.vue` | Стандартный скролл-вьюпорт с автоподстройкой на resize/content |
| **shared/component** | `Arrow.vue`, `BaseSeparator.vue` | Общие примитивы-виджеты |

Ключевые composables в `shared/`: `useTypeahead` (буквенный поиск), `useSelectionBehavior`
(`selectionBehavior: 'replace' | 'toggle'` — замена vs переключение значения при клике,
соединяется с выделением-при-фокусе), `useGraceArea` (hover-safe зона для Tooltip/HoverCard),
`useArrowNavigation` (единая навигация стрелками с `skipItems`), `useBodyScrollLock`,
`useHideOthers`, `onFocusOutside`, `useFormControl`, `useSize`, `useId`, `useKbd`,
`useSingleOrMultipleValue`, `useControllableModel`, `useDateFormatter`, `handleAndDispatchCustomEvent`.
Плюс модули: `date/` (календарная математика: comparators, segment, useDateField),
`agent/` (новое: реестр «агентных» операций UI, `webmcp` — мост к WebMCP/браузерным агентам),
`shared/color/` (цветовая модель для color-виджетов).

### 3.2 Виджеты и compound-части

**Раскрытие/диалоги**
- **Collapsible**: Root, Trigger, Content (+Presence).
- **Dialog**: Root, Trigger, Close, Overlay(+OverlayImpl), Content(+ContentImpl, ContentModal, ContentNonModal), Title, Description, Portal. (AlertDialog: Root, Trigger, Cancel, Action, Overlay, Content, Title, Description, Portal — тот же скелет без клика-мимо-закрыть и с role="alertdialog".)
- **Drawer** (новый): Root, Provider, Trigger, Close, Content(+ContentImpl), Overlay(+Impl), Handle, SwipeArea, Viewport, Indent, IndentBackground, Title, Description, Portal, VirtualKeyboardProvider + composables `useDrawerSnapPoints` (snap points), `useSwipeDismiss`, `useDrawerVirtualKeyboard`.
- **Popover**: Root, Trigger, Close, Anchor, Arrow, Content(+ContentImpl, ContentModal, ContentNonModal), Portal. Внутри Popper + DismissableLayer + FocusScope + Presence.
- **HoverCard**: Root, Trigger, Content(+Impl), Arrow, Portal (+ `useGraceArea` — безопасная зона курсора).
- **Tooltip**: Root, Trigger, Provider, Content(+Impl, +ContentHoverable), Arrow, Portal. Provider — глобальные задержки (`delayDuration`, `skipDelayDuration`, `disableHoverableContent`).

**Меню**
- **Menu** (общая база DropdownMenu/ContextMenu/Menubar): Root/Anchor/Trigger/Content(+Impl/RootContentModal/RootContentNonModal)/Sub/SubContent/SubTrigger/Item(+Impl)/ItemIndicator/CheckboxItem/RadioGroup/RadioItem/Group/Label/Separator/Arrow/Portal.
- **DropdownMenu** = Menu + своих файлов-шаблонов (+`DropdownMenuFilter` — фильтр в меню).
- **ContextMenu** (+Trigger по правой кнопке, utils).
- **Menubar** (+`MenubarMenu` — меню внутри строки меню; горизонтальный роуинг между триггерами).
- **NavigationMenu**: Root, Sub, List, Item, Trigger, Link, Content(+Impl), Indicator, Viewport (анимированные вкладки-меню с «простыми состояниями» и задержками).

**Списки/выбор**
- **Select**: Root, Trigger, Value, Icon, Content(+Impl, ItemAlignedPosition, PopperPosition), Portal, Group, Label, Item, ItemText, ItemIndicator, Separator, Arrow, Viewport, ScrollUpButton, ScrollDownButton(+Impl), **BubbleSelect** (нативный селект для форм), Provider. Одиночный выбор.
- **Listbox** (новый): Root, Content, Filter, Group, GroupLabel, Item, ItemIndicator, Virtualizer + `selectionSelector`; множественный выбор, `useSelectionBehavior`, виртуализация.
- **Combobox** (новый): Root, Trigger, Anchor, Arrow, Cancel, Content(+Impl), Empty, Group, Input, Item, ItemIndicator, Label, Portal, Separator, Viewport, **Virtualizer** + `useComboboxContentPositioning`, `useFilter`.
- **Tree** (новый): Root, Item, Virtualizer (+ `utils.ts`: expands, selection, keyboard).
- **TagsInput**: Root, Input, Item, ItemDelete, ItemText, Clear (+`TagGroup`: Root, Item, ItemText, ItemDelete).
- **Checkbox**: Root, Indicator, GroupRoot (группа + nested).
- **RadioGroup**: Root, Item, Indicator, (+`Radio` alias).
- **Switch**: Root, Thumb. **Toggle**: Toggle. **ToggleGroup**: Root, Item. **Slider**: Root, Track, Range, Thumb(+Impl), Horizontal, Vertical. **SliderArea** (новый): Root, Area, Region, Thumb — слайдер с регионами.
- **Rating** (новый): Root, Item, ItemIndicator.

**Формы/инпуты**
- **Form**: FormRoot (агрегация полей и валидации).
- **Field**: Root, Control, Label, Description, Error, Validity + `useFieldValidation`, `getFieldAriaAttrs`.
- **Label** (базовая). **Input-виджеты**: NumberField (Root, Input, Increment, Decrement), PinInput (Root, Input), Editable (Root, Area, Input, Preview, EditTrigger, CancelTrigger, SubmitTrigger), Autocomplete (Root, Input — новый, фильтруемый инпут).
- **Date/Time семейство** (на модуле `date/`): DateField, TimeField, TimeRangeField, DateRangeField (Root, Input...); Calendar, RangeCalendar, MonthPicker, MonthRangePicker, YearPicker, YearRangePicker (Root + Grid/GridBody/GridRow/HeadCell/Header/Heading/Cell/CellTrigger/Prev/Next); DatePicker, DateRangePicker (Field+Calendar+Popover: Root, Field, Input, Trigger, Content, Close, Arrow, Anchor, Calendar/Grid/...).
- **Color семейство** (на `shared/color/`): ColorArea, ColorField, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorPicker (демо-агрегат).

**Прочее**
- **Accordion**: Root, Item, Header, Trigger, Content (+`AccordionViewport`), single/multiple через `useSingleOrMultipleValue`.
- **Toast**: Provider, Root(+Impl), Title, Description, Action, Close, Viewport, Positioner, Portal, Announce, AnnounceExclude, Arrow, FocusProxy + менеджер (`createToastManager`, `useToastManager`, `useToastStore`) — очередь тостов снаружи реактивности.
- **Progress**: Root, Indicator. **Separator**. **AspectRatio**. **Avatar**: Root, Image, Fallback.
- **ScrollArea**: Root, Viewport, Scrollbar(+Auto/Hover/Glimpse/Scroll/Visible/Impl, X/Y), Thumb, Corner(+Impl), Virtualizer.
- **Splitter**: Group, Panel, ResizeHandle (+ большая утилитная база `Splitter/utils/*`: layout, pivot, registry, storage/persistence).
- **Stepper**: Root, Item, Trigger, Indicator, Title, Description, Separator.
- **Pagination**: Root, List, ListItem, First/Prev/Next/Last, Ellipsis.
- **Carousel** (новый): Root, Content, Item, Next, Previous, Indicator, IndicatorGroup, Viewport, AutoplayToggle + `useCarousel*`.
- **Toolbar**: Root, Button, Link, Separator, ToggleGroup, ToggleItem (роуинг на RovingFocus).
- **Tabs**: Root, List, Trigger, Content, Indicator.

### 3.3 Файловые конвенции (что стоит позаимствовать дизайн-системе)

- папка на виджет: `Widget/WidgetPart.vue` (одна часть — один файл), `Widget/index.ts` (barrel), `Widget/story/` (живые примеры), `Widget/utils.ts` / `Widget/use<Widget>.ts` (виджетная логика) — то же можно повторить в $mol: один файл на класс-виджет.
- общие примитивы — в `shared/` и отдельных «слоях» (Primitive/Collection/Presence/Popper/DismissableLayer/FocusScope/RovingFocus);
- контекст = provide/inject с префиксом виджета (scoped — без обязательного Provider);
- контролируемость: `modelValue`/`update:modelValue` + `defaultValue`, семантика «контролируется с первого рендера»;
- именование внутренних файлов: `*Impl.vue` (общая реализация для modal/non-modal вариантов).

---

## 4. Сравнение Reka/Radix vs Ariakit (кратко)

**Есть в Reka/Radix, нет в Ariakit:**
- Presence — готовая обвязка exit-анимаций (у Ariakit ближайший аналог `animated/animating/mounted` в Disclosure).
- Готовые «виджетные» слои DismissableLayer/FocusScope/Teleport/VisuallyHiddenInput как публичные примитивы (у Ariakit — внутренние utils диалога).
- Большие виджетические семейства: Calendar/Date*/Time*/DatePicker'ы, Color-семейство, ScrollArea, Toast(+менеджер), Slider/SliderArea, Splitter, Stepper, Pagination, Carousel, AspectRatio, Avatar, Progress, Rating, Editable, NavigationMenu, Tree, Drawer с snap points, Listbox (мультивыбор), TagsInput/TagGroup, Field/Validity, BubbleSelect.
- Встроенная **виртуализация** как части (ListboxVirtualizer, TreeVirtualizer, ComboboxVirtualizer, ScrollAreaVirtualizer); у Ariakit — `CollectionRenderer` (рендер items без монтирования, примерно та идея).
- `useSelectionBehavior` (replace/toggle), `useGraceArea` (hover-safe), `useSingleOrMultipleValue` (single|multiple), date-математика, `agent/` (WebMCP-мост).

**Есть в Ariakit, нет в Reka:**
- **virtualFocus / aria-activedescendant** — полноценный Combobox-режим, когда DOM-фокус остаётся в инпуте (в Reka есть только частичные решения; `useControllableModel`+`useTypeahead` не покрывают).
- Богатейший Composite: 2D-сетки (`rowId`, CompositeRow), `focusLoop/focusWrap/focusShift`, `compositeElementInFocusOrder`, `moves`-счётчик, `CompositeHover`, `CompositeOverflow` (overflow-меню «ещё»), typeahead интегрирован.
- «Выбор следует за фокусом» (`setValueOnMove`/`selectOnMove`) вынесено в состояние стора.
- Ядро форм (values/errors/touched/validate/submit, массивы через Push/Remove, связка label/error/description) — в Reka только Field+Validity и Form-агрегатор.
- **Перехват закрытия** (`onHideRequest`-middleware) и `onClose` cancelable-событие диалога; `hideWhenAnchorHidden`.
- Текстовые значения пунктов для typeahead из детей (`children`/`typeaheadText`), `Menu.values` для checkbox/radio, меню-бар приложенческого типа, Composite-overflow.
- Развитый hover-поппер: polygon «safe triangle», `timeout/showTimeout/hideTimeout/skipTimeout`, глобальный тултип-стек, `type: label|description`.
- `aria-disabled` + `accessibleWhenDisabled` + `onFocusVisible` как централизованная модель Focusable (в Reka — `disabledAttr.ts`, но без фокусируемого disabled).
- Store-инварианты: связка/слияние сторов (`store`+`mergeStore`), селекторные подписки, запрет конфликтующих пропсов; каркас «стор без фреймворка» (можно скопировать буквально).
- `getAnchorRect`/`updatePosition` как официальные точки расширения позиционирования (пример textarea-комбобокс, popover по выделению).
- Postioning-метрики в CSS-переменных (`--popover-anchor-width`, `--popover-available-*`) для стилей/адаптива.

**Общее у обоих:** роуинг (Composite/RovingFocus+Collection), typeahead, портал, ловушка фокуса, блокировка скролла body, слои «клик мимо», цикл открытости с анимацией, popper-позиционирование (flip/shift/gutter/collision), Menubar/Submenu-иерархия, полиморфизм (render/asChild), связки aria (label/description/id).

**Вывод для Eve/$mol:** концептуальный каркас Ariakit (сторы-слои: Collection→Composite, Disclosure→Dialog→Popover→Hovercard→Tooltip, middleware закрытия, virtualFocus) — лучший источник абстракций для «поведенческого ядра» на $mol (методы-свойства + `$mol_wire`). У Reka брать: набор виджетических доменов (даты, тосты, дерево, скролл-бар, сплиттер), Presence-модель анимаций, слои DismissableLayer/FocusScope как явные примитивы, `useControllableModel`-семантику контролируемости.

---

## 5. Таблица соответствий: виджет → поведенческое ядро → $mol-абстракция

| Виджет | Поведенческое ядро (источник) | Что переносить в $mol-абстракцию |
|---|---|---|
| Список с навигацией (Toolbar, TagList) | Ariakit Composite store (activeId, moves, next/prev) | `$mol_focus_ring`: одна tab-остановка, активный элемент, чистые функции навигации id→id |
| Grid/сетки (Select Grid, таблицы) | Composite 2D (rowId, focusWrap/focusShift/focusLoop, up/down по строкам) | расширение `$mol_focus_ring` режимом `row_id()` и алгоритмами normalizeRows/verticalize |
| Табы | Tab store (activeId ≠ selectedId, selectOnMove, panels↔tabId) | `$mol_tabs_core`: `active_id()`, `selected_id()`, `select_on_move()`; панели — коллекция с привязкой |
| Select | Select store (value, setValueOnMove, virtualFocus) + Popover | `$mol_select_core`: `value()`, `value_on_move()`, popup-ядро; `virtual_focus()` |
| Combobox | Combobox store (inputValue/activeValue/selectedValue, selectOnMove, resetValueOn*) | `$mol_combo_core`: фильтр (`filter_query()`), «выбор следует за фокусом», `aria-activedescendant`; сброс значения по событиям скрытия/выбора |
| Autocomplete/поиск в меню/списке | Reka useFilter + Combobox Virtualizer | модуль фильтрации; коллекция с виртуальным рендером (`CollectionRenderer`) |
| Menu/Dropdown | Menu store (Composite + hovercard-режимы + parent) | `$mol_menu_core` наследует popover+focus_ring; `parent()` для сабменю, `hide_all()` |
| Submenu | Menu parent chain, направления стрелок | отдельный mixin «иерархия попапов» (open/close one-level) |
| Menubar | MenuBar store (горизонтальный роуинг триггеров) | `$mol_menubar_core` = focus_ring(horizontal) + подменю |
| ContextMenu | Popover `getAnchorRect` = rect клика | канал `anchor_rect()` |
| Tooltip | Tooltip store (timeout/skipTimeout/type, глобальный стек) | `$mol_tooltip_core`: глобальный синглтон «один активный», `tooltip_type()`, задержки |
| HoverCard | Hovercard store + polygon grace | `$mol_hovercard_core`: таймауты + `grace_area()` (safe triangle) |
| Dialog | Dialog (modal, backdrop, portal, disableTree, nested stack, onClose cancelable) | `$mol_dialog_core`: `modal()`, `backdrop()`, `disable_outside()`, стек диалогов, `close_request()` с возможностью отмены |
| AlertDialog | Dialog + отсутствие dismiss по клику мимо | флаг `dismiss_on_outside()` |
| Drawer | Reka Drawer (swipe dismiss, snap points, body scroll) | `$mol_drawer_core` + `snap_points()`; компонент-триггер свайпа |
| Popover | Popover store + позиционирование | `$mol_popper` (движок + CSS-переменные) и `$mol_popover_core` поверх dialog |
| Accordion/Collapsible | Disclosure store (open/mounted/animating) | `$mol_openable` база: open/mounted/animating + Presence-события; single/multiple = `values()` |
| Toast | Reka Toast-менеджер (очередь, позишнер, announce) | менеджер-синглтон `$mol_toast_queue` + announce-регион |
| Tree | Reka Tree (expand/selection/keyboard) + Ariakit Composite | `$mol_tree_focus`: роуинг + иерархия раскрытия |
| TagsInput/Tag input | Ariakit Tag store (values[], add/remove, composite с input) | `$mol_tags_core` поверх focus_ring: создание/удаление тегов из инпута |
| Checkbox | Checkbox store (value\|"mixed") | `$mol_check_core`: `value()` (bool/mixed), aria-привязки |
| RadioGroup | Radio store (value, стрелки двигают+выбирают) | `$mol_radio_core`: навигация стрелками, выбор при move |
| Switch/Toggle | Toggle (pressed) | канал `pressed()` |
| ToggleGroup | useSingleOrMultipleValue + RovingFocus | `value(): string|string[]` + focus_ring |
| Slider | Reka Slider (pointer capture, keyboard) | `$mol_slider_core`: `value()` (число/массив-диапазон), шаг, aria-valuenow |
| Form | Ariakit Form store (values/errors/touched/validate/submit, push/remove) | `$mol_form_core` + поля с `name`; синхронизация label/error/description автоматом |
| Field | Reka Field (Control/Label/Description/Error/Validity) | `$mol_field` (обвязка aria + validity) |
| Tabs-within-Select / Command Menu | Ariakit: Select+Combobox+Tabs связка сторов (`combobox`, `select`, `tab` опции) | правило «сторы связываются через ссылки» (child-методы), композитные виджеты Eve собираются тем же способом |
| ScrollArea, Splitter, Carousel, Stepper, Pagination, Progress, Rating, Avatar, AspectRatio, Color*, Calendar/Date* | поведение виджетов (Reka) | переносить как доменные виджеты с каналами `value()`/`range()`; даты — обособленный модуль как `date/` у Reka |

---

## 6. Практические рекомендации для ui-kit на $mol

1. **Портировать ядро в отдельный слой без DOM-зависимостей** (как это уже сделал Ariakit: `ariakit-store`/`ariakit-components`): Collection → Composite → Disclosure → Dialog → Popover → Hovercard → Tooltip/Menu. Это самый ценный артефакт исследования: каркас «сторов-слоёв».
2. **Минимальный велосипед для старта**: `$mol_openable` (open/mounted/animating + hide-middleware), `$mol_focus_ring` (роуинг + typeahead), `$mol_popper` (позиционирование), `$mol_layer` (dismissable + focus trap + стек). Остальное — комбинация этих четырёх.
3. **Ввести три канала состояния** (методы-свойства): активное (`active`), выбранное (`selected/value`), открытое (`open`) — как разделяет Ariakit (activeId/selectedId) и Reka (`useSelectionBehavior`).
4. **События-запросы** (может ли перехватчик отменить действие) — сквозная паттерн-тема: `hide`, `close`, `value change` должны идти как отменяемые события («запрос»), а не как присвоения.
5. **disabled**: `aria-disabled` + опциональная фокусируемость (APG) — заложить в базовый фокусируемый элемент с самого начала.
6. **Анимации открытости** — пара `animating/mounted` в ядре (и Ariakit, и Reka дошли до одного и того же решения независимо).
