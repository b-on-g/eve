# План набора компонентов Eve

Статус: черновик плана (2026-12-17). Связано: [TODO_COMPONENTS.md](TODO_COMPONENTS.md)
(чек-лист паритета с Ant Design), [TODO.md](TODO.md), [decisions/ariakit](decisions/ariakit/readme.md),
[AGENTS/AGENTS.md](AGENTS/AGENTS.md).

## 1. Что изучено (источники)

* **$mol** — сайт [mol.hyoo.ru](https://mol.hyoo.ru) и исходники (`mam/mol`): каталог виджетов,
  токены `$mol_theme`/`$mol_gap`/`$mol_layer`, грамматика `view.tree` (`mol/view/view.lang.tree`),
  плагины `$mol_nav`/`$mol_pop`/`$mol_hotkey2`, депрекейты (`$mol_atom2_*`, `!key`-формы).
* **b-on-g (bog)** — канон стиля зафиксирован в скилле [b-on-g/mol_skill](https://github.com/b-on-g/mol_skill)
  (`STYLE.md`, `VIEW_TREE.md`, `COMPONENTS.md`, `TESTS.md`) и в [b-on-g.github.io/smalljs](https://b-on-g.github.io/smalljs/llms.txt);
  готовые компоненты — в `kit`, `ui`, `builderui`; поведения-плагины — `tooltip`, `popup`, `selection`.
* **Ant Design v5** — ~63 компонента, токены 4 уровней (seed → map → alias → component) через `ConfigProvider`.
* **Ariakit** — фреймворк-агностичные сторы (`ariakit-store`/`ariakit-components`): Collection → Composite,
  Disclosure → Dialog → Popover → Tooltip/Menu; virtual focus, отменяемые запросы закрытия, ядро форм.
* **Reka UI v2** (Vue-порт Radix) — ~55 виджетов с Root/Trigger/Content, слои Primitive/Collection/Presence/
  Popper/DismissableLayer/FocusScope/RovingFocus, встроенные виртуализаторы.
* **Base UI / React Aria** — перекрёстная сверка «клетки полноты» набора.

Полные разборы: [decisions/research/mol-framework.md](decisions/research/mol-framework.md),
[decisions/research/ariakit-rekaui.md](decisions/research/ariakit-rekaui.md),
[decisions/research/antd-inventory.md](decisions/research/antd-inventory.md),
[decisions/research/bog-idioms.md](decisions/research/bog-idioms.md).

## 2. Архитектурные принципы плана

1. **Слоистость**: токены → поведенческие ядра → примитивы → контролы → оверлеи/навигация →
   data display → feedback → системное. Вышележащее строится только из нижележащего.
2. **Компонент = тонкий подкласс стока (или ядра) + css-отклонения + `attr *`-модификаторы.**
   Варианты (`variant/size/colors`) атрибуты + `'@':` в `view.css.ts`, а не пропсы-API.
   Правило «не зеркалить CSS в API» (bog STYLE.md): динамика — через css-переменные, не инлайн.
3. **Поведение и a11y — по Ariakit** ([decisions/ariakit](decisions/ariakit/readme.md)): roving tabindex,
   отменяемое закрытие, две формы disabled, разрешённый список `data-*`/`aria-*` для стилизации.
   **Состав и сценарии — паритет с Ant Design** ([TODO_COMPONENTS.md](TODO_COMPONENTS.md)).
   **Составные части (compound) — по словарю Reka/Radix** (Root/Trigger/Content/Item).
4. **Контролируемость — каналами мол**: `x?` канал (читается `x()`, пишется `x(next)`) — это и есть контракт
   `default_x` / `x` / `set_x` из Ariakit. `value? <=> ...` — двусторонний бинд, `default` — значение умолчания канала.
5. **Глобальное поведение — плагины, не компоненты**: tooltip, попапы, хоткеи, тема, выделение —
   `plugins /` + `<= Name $eve_*_plugin` (бог: `$bog_tooltip_plugin`, `$bog_builderui_skin`; мол: `$mol_theme_auto`).
6. **Две первичные абстракции** — `$eve_surface` (материал: цвет/вариант/размер/состояние) и `text` (`$eve_text_*`).
   Всё, кроме служебного, держится на них.
7. **«Родовые травмы» $mol не повторяем** ([decisions/родовые_травмы](decisions/родовые_травмы)):
   в `eve` только UI (нет `$eve_base64` рядом с кнопкой), классический Radio есть, `major/minor` и цвета —
   атрибуты сущности, а не отдельные компоненты.
8. **Композиция поведений** — по [decisions/ubiquotus language](decisions/ubiquotus language/readme.md):
   взаимоисключающие состояния (`enabled`/`hover`/`pressed`/`loading`/`disabled`) живут в одной оси `state`,
   независимые аспекты (`copy` + `hover`) — ортогональны и комбинируются плагинами.

## 3. Слой 0. Токены, типографика, тема

| Что | Статус | Сделать |
| --- | --- | --- |
| Палитра (`palette/`, OKLCH + HSL fallback) | есть, 10 пресетов | держать модель «тема = 4 параметра + `radius_ratio`», пресеты короткие |
| Типографика (`$eve_text_*`) | есть (`bodyMd` и др.) | контракт ролей → стили бренда (many-to-one) — в [identity/readme.md](identity/readme.md); **в $mol токенов нет** — шкала у каждого пака (size/weight/line, `1rem` база, `1.5rem` строка, `.5rem` ритм — [AGENTS/размеры и отступы](AGENTS/размеры и отступы)); привести к antd Typography, не к inline h1..h6 из `$mol_text` |
| Идентика бренда (`identity/`) | есть | контракт, паки `$mol`/Geist/WB, strictness, session-lock, переключатель и адрес (`#!identity=`/`?identity=`) — всё в [identity/readme.md](identity/readme.md). **Дальше (генеральное направление): runtime-решение идентики с «пребилдом» — runtime → запечённый (builded) бренд-бандл**; демо компонентных биндингов (segmented-проба у брендов) |
| Размеры/отступы | частично ($mol_gap) | `control_height` (min 40px/6mm для тач), радиусы (`radius = height / radius_ratio`), шкала `0.25/.5/.75/1rem` |
| Слои z-index | `$mol_layer` 1..5 | оставить, добавить слои оверлеев (диалог → поповер → тултип → тост) |
| Motion | нет | токены длительности/кривой (модель antd `motion`), анимации закрытия через `data-enter`/`data-leave` |
| Тема | `theme/`, `palette/` | скин-плагин (модель `$bog_builderui_skin`): атрибуты на корне + raw `theme.css` с пресетами; **редактор тем = генератор атрибутов/переменных**, не TS-кода |

## 4. Слой 1. Поведенческие ядра (абстракции Ariakit → $mol)

Всё поведение виджетов собирается из этих ядер; каждое — модуль `eve/<core>/` с каналами-настройками
(«поведение как конфигурация», решения ariakit §1). Не начинать виджет, пока его ядро не готово.

| Ядро Eve | Ariakit | Reka/Radix | Что делает | На чём в $mol |
| --- | --- | --- | --- | --- |
| `$eve_openable` | Disclosure store | Presence + Dialog lifecycle | `open` → `animating` → `mounted`; отменяемые запросы закрытия (`hide_on_escape`, `hide_on_outside_click`, «предупреждение при закрытии») | каналы `showed?`, `$mol_after_*` |
| `$eve_composite` | Composite (roving tabindex / `virtual_focus`, typeahead, 2D `rowId`) | RovingFocus + useTypeahead + Collection | одна таб-остановка, `activeId`, стрелки/Home/End/PageUp/Down, typeahead, пропуск `disabled`, «мышь двигает активный» | расширение `$mol_nav` (сейчас только стрелки/cycle) |
| `$eve_collection` | Collection | Collection/RegisterItem | реестр айтемов с DOM-порядком и ключами | мульти-свойства `Row*` view.tree |
| `$eve_popper` | Popover (gutter/shift/flip/slide/sameWidth/fitViewport, `getAnchorRect`) | Popper | позиционирование к якорю, CSS-переменные метрик (`--popover-anchor-width`, `--popover-available-*`) | расширение `$mol_pop` (auto-flip уже есть) |
| `$eve_dismissable` | Dialog (modal, стек, `onHideRequest`) | DismissableLayer + FocusGuards | стек оверлеев (Escape — только верхний), клик мимо, inert снаружи, focus trap + возврат к триггеру | новый плагин (`$mol_pop` даёт часть) |
| `$eve_focusable` | Focusable | FocusScope | `focus-visible`, доступный disabled (`aria-disabled` остаётся в навигации) | `event *`/`attr *`, `focused()` |
| `$eve_field` | Form/Field (Label/Error) | Field/Fieldset | контракт поля: `label`↔control, `aria-describedby`, `aria-invalid` **только при видимой ошибке** | новый |
| `$eve_selection_single/multiple` | Composite selected | useSelectionBehavior | выбор значения (есть!) | `selection/` — свести с composite |
| `$eve_tooltip_plugin` | Tooltip (задержки 500/300мс, hover + focus-visible) | Tooltip + useGraceArea | тултип как плагин-поведение | взять `$bog_tooltip_plugin` |
| `$eve_presence` | animating states | Presence | `data-open`/`data-enter`/`data-leave` для анимаций | css `@keyframes` в raw `.view.css` |

Сквозные контракты ядер: **disabled в двух формах** (`disabled` пропускается стрелками / `aria-disabled`
сохраняет фокус), **«выбор следует за фокусом»** опцией, **роли ставим только когда навигация реализована**
(`menubar/menu`-правило), сигналы событий — каналы `x?`, а не коллбеки.

## 5. Слой 2–7. Каталог компонентов

Обозначения источника: **есть** — уже в eve; **bog** — взять/адаптировать из `b-on-g/ui|builderui|kit`;
**сток** — тонкий подкласс `$mol_*`; **новый** — писать на ядрах. Фаза — из §6.

### Примитивы

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| surface, text | Layout/Theme, Typography | — | есть | 0 |
| `icon` | Icon | — | новый | 1 |
| `divider` | Divider | — | bog (`ui_divider`) | 1 |
| `flex`, `grid`, `space` | Flex, Grid Row/Col, Space | — | flex есть; grid/space новый | 1 |
| `layout` (header/sider/content/footer) | Layout | — | новый | 2 |
| `vis_hidden` | — | Ariakit VisuallyHidden | новый | 0 |
| `skeleton` | Skeleton | Reka Skeleton | bog (`ui_skeleton`) | 1 |
| `scroll` | — | Reka ScrollArea | новый | 3 |
| `splitter`, `masonry` | Splitter, Masonry | Reka Splitter | новый | 3 |

### Кнопки и действия

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| button (+major/minor→атрибуты) | Button | Command | есть → рефакторинг (см. §7, тонкий подкласс стока) | 0 |
| `toggle`, `toggle_group` | Segmented | Base UI Toggle(/Group) | segmented есть → обобщить | 2 |
| `float_button` | FloatButton | — | новый | 3 |

### Data Entry

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| `field` (label/error/descr контракт) | Form.Item | Ariakit Field | новый (ядро!) | 0 |
| `input` (text, textarea) | Input, Input.TextArea | — | сток `$mol_string`/`$mol_textarea` | 1 |
| `input_number` | InputNumber | Base/Reka NumberField | новый | 2 |
| checkbox ✓ (+group) | Checkbox | Ariakit Checkbox (`mixed`) | есть → доп. `aria-checked=mixed` | 0 |
| radio ✓ (+group) | Radio | Ariakit Radio | есть | 0 |
| switch ✓ | Switch | Reka Switch | есть | 0 |
| slider ✓ | Slider | Reka Slider(+Area) | есть → a11y-выравнивание | 2 |
| `select` (single/multiple) | Select | Ariakit Select / Reka Listbox | новый (сток `$mol_select` — только поиск) | 1 |
| `combobox` | AutoComplete | Ariakit Combobox (`virtual_focus`) | новый — **отдельная сущность от select** | 2 |
| `form` (+list, rules, status) | Form | Ariakit Form (values/errors/touched/validate/submit) | новый | 2 |
| date/time: `date_field`, `date_picker`, `calendar`, `time_field` | DatePicker/TimePicker/Calendar | Reka Date семейство (сегментные поля) | новый | 3 |
| `upload` | Upload | DropZone (React Aria) | новый | 3 |
| `transfer` | Transfer | — | новый | 3 |
| `tree_select`, `cascader` | TreeSelect, Cascader | Reka Tree + Combobox | новый | 3 |
| `mentions`, `otp`, `rate`, `color_picker`, `token_field` | Mentions, Input.OTP, Rate, ColorPicker, — | Base OTP Field, Reka Rating, Reka Color-семейство | новый | 3 |

### Навигация

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| tab ✓ | Tabs | Ariakit Tab | есть → APG: связка tab↔tabpanel, «выбор следует за фокусом» | 0 |
| `menu` (+menu_button, `dropdown`) | Menu, Dropdown | Ariakit Menu/MenuBar | новый | 1 |
| `context_menu` | — | Reka ContextMenu | новый | 3 |
| `breadcrumb` | Breadcrumb | — | bog (`ui_breadcrumb`) | 2 |
| pagination ✓ | Pagination | — | есть → a11y | 2 |
| `steps` | Steps | Reka Stepper | новый | 2 |
| `tree` (view) | Tree | Reka Tree | новый | 2 |
| `sidebar`, `command` (палитра) | — | bog `ui_sidebar`, `ui_command` | bog | 3 |
| `anchor`, `affix`, `back_top` | Anchor, Affix, BackTop | — | новый | 3 |

### Data Display

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| card ✓ | Card | — | есть | 2 |
| `table` (MVP: columns/render, sort, selection, pagination) | Table | bog `ui_table` поверх `$mol_grid` | bog → адаптация; **отдельный проект** | 2 |
| `list` | List | `$mol_list` | сток | 2 |
| chip ✓, badge ✓ | Tag, Badge/Ribbon | Reka TagGroup/TagsInput | есть → закрываемый tag, группа тегов | 2 |
| avatar ✓ (+group) | Avatar | — | есть | 2 |
| `collapse` (accordion) | Collapse | Reka Accordion/Collapsible | новый | 2 |
| `popconfirm` | Popconfirm | Menu + Dialog | новый | 2 |
| `statistic`, `timeline`, `descriptions`, `image` | Statistic, Timeline, Descriptions, Image | PreviewCard (Base) | новый | 3 |
| empty ✓ | Empty | — | есть | 2 |
| `carousel`, `qrcode`, `watermark`, `kbd` | Carousel, QRCode, Watermark, — | Reka Carousel | новый | 3 |

### Feedback

| Eve | antd | Ядро / аналог | Источник | Фаза |
| --- | --- | --- | --- | --- |
| alert ✓ | Alert | — | есть → динамика/закрытие | 2 |
| `toast` (+manager) | Message/Notification | Reka Toast(+manager) | bog (`ui_toast`) | 1 |
| `dialog` (modal, confirm, alert) | Modal | Ariakit Dialog (стек, отменяемое закрытие) | bog (`builderui_dialog`) | 1 |
| `drawer` (sheet) | Drawer | Reka Drawer (snap points) | bog (`ui_sheet`) | 2 |
| `progress` | Progress | Reka Progress/Meter | bog (`builderui_progress`) | 1 |
| `spin` (loading-состояние) | Spin | ось `state` surface | новый | 2 |
| `result` | Result | — | новый | 3 |
| `tour` | Tour | — | новый | 3 |

### Системное

| Eve | antd | Источник | Фаза |
| --- | --- | --- | --- |
| `app` (контекст тостов/модалок) | App | новый | 2 |
| theme + themer | ConfigProvider/theme | есть (§3) | 0–1 |
| locale | Locale | `$mol_locale` | 2 |

## 6. Фазы

**Фаза 0 — Фундамент** (ничего нового «наружу», но всё задаёт правила):
типографическая шкала text + размеры/движение (§3); ядра `openable`, `composite`, `collection`,
`popper`, `dismissable`, `focusable`, `field` (§4); семантика disabled в двух формах; рефакторинг button
(тонкий подкласс стока, `major/minor`/цвет/размер — атрибуты); выравнивание checkbox (mixed), radio, switch,
tabs, segmented по APG; приведение кода к канону mol_skill (§7).

**Фаза 1 — Критические дыры top-30**: `input`, `select`, `dialog`, `popover`, `tooltip` (плагин),
`toast`, `menu`/`dropdown`, `form` (+field из фазы 0), `progress`, `skeleton`, `icon`, `divider`, `flex/grid/space`.

**Фаза 2 — Композиты и data display**: `table` (MVP), `list`, `collapse`, `breadcrumb`, `steps`, `tree`,
`popconfirm`, `drawer`, `input_number`, `combobox`, `spin`, `toggle_group`, выравнивание card/avatar/
chip/badge/empty/alert, `app`-контекст, locale.

**Фаза 3 — Домены и специализация**: семейство дат/времени, `upload`, `transfer`, `tree_select`/`cascader`,
`mentions`, `otp`, `rate`, `color_picker`, `carousel`, `tour`, `watermark`, `qrcode`, `toolbar`, `meter`,
`scroll`, `context_menu`, `command`, `sidebar`, `preview_card`, `token_field`, `splitter`, `masonry`, DnD,
виртуализация.

Критерий готовности фазы — DoD (§8) на каждый компонент плюс зелёный веб-аудит.

## 7. view.tree: современные идиомы (устарело → новое)

Канон: `mol/view/view.lang.tree` + [b-on-g/mol_skill](https://github.com/b-on-g/mol_skill)
(`references/VIEW_TREE.md`, `STYLE.md`; полный разбор — [research/mol-framework.md](decisions/research/mol-framework.md),
[research/bog-idioms.md](decisions/research/bog-idioms.md)).

| Устарело / легаси | Современное |
| --- | --- |
| `field_select!index`, `Task_row!key` | `field_select*`, `Task_row*` (единственная реально deprecated-форма — компилятор ругается в `mol/view/tree2/class/props.ts`) |
| `Some*default`, `Some*k?v` дефолты в ключе | только `name*` / `name*?`, порядок строго `name*?` |
| `sub \`строка` | `sub /` с примитивом/биндингом внутри: `sub / <= title \`, `sub / @ \Text` (в bog/eve старой формы нет — 0 вхождений) |
| просто вложенные строки вместо списка (это цепочка `a <= b <= c`) | явный `sub /`; неименованный компонент в списке — ошибка, нужен `<= Name $Class` |
| `.view.css` с `[mol_xxx]`-селекторами, `var(--mol_theme_*)` наобум | `.view.css.ts` + `$mol_style_define($x, { Head: {...}, '@': {...} })`; raw `.view.css` — только `@keyframes`/`@media`/`content`/css-переменные |
| `$mol_atom2_*`, `@ $mol_atom2` | `@ $mol_mem` / `@ $mol_mem_key` / `@ $mol_action` (= `$mol_wire_solo/plex/method`), `$mol_wire_probe/field` |
| `$mol_hotkey` | `$mol_hotkey2` |
| `namespace $.$$.view`, JAM.JS | `.view.tree` + `.view.ts` в `namespace $.$$ { export class $x extends $.$x }`, fluent `.make({})` для разовых оверрайдов |
| `theme \`$mol_theme_accent` (строкой) | токены `$mol_theme.*` / eve-токены |
| создание компонентов и сайд-эффекты в `.make({})`/TS | композиция и биндинги — в дереве, `.view.ts` тонкий («если всё в дереве — `.view.ts` не нужен») |

**Живые формы (использовать):** `<=` с fallback-цепочками (`title <= hint_safe <= hint \`), `<=>` для каналов,
`=>` экспорт свойств под-вида, `*`/`^` словари с наследованием (обязателен `^` первой строкой `attr *`),
`@ \` локализация + `.locale=*.json`, `null`-отключение, `- \` комментарий (но задачи — в TODO, не в дереве),
мульти-свойства `Row*`/`option_click*?`, типизация списков `options /string`, генерики `$mol_vector_2d<number>`.
Провод `=` (`wired = Calc result`) — экспериментальный, «на вырост», в плане не опираться.

**Отклонения eve от канона — починить** (подробности в [research/bog-idioms.md](decisions/research/bog-idioms.md) §6):
1. `@$mol_mem` → `@ $mol_mem` (114 вхождений без пробела против 3 с пробелом).
2. Убрать `as any` из `.view.css.ts` (есть в `tab/tab.view.css.ts`) — «TS-ошибка означает неверную форму».
3. `button.button.view.tree` повторно реализует `$mol_button` целиком → тонкий подкласс стока + css + `attr *`.
4. Решить с суффиксами `?event` (`click?event`) — зафиксировать как локальную конвенцию eve или свести к `click?`.
5. Форматирование view.tree (главная боль из `decisions/todo`): табы, Unix-EOL, перевод строки в конце, одинарные
   пробелы — закрыть `view-tree-lsp`/форматтером в ритуале, чтобы новичок не встречался с ошибками формата.

## 8. Правила добавления компонента (DoD)

1. **Модуль** `eve/<name>/`, FQN `$eve_<name>` (имя = путь, `snake_case`; под-виды — с Большой буквы
   (`Row*`, `Submit`); один каталог = один класс).
2. **Состав файлов**: `*.view.tree` (композиция + биндинги, максимум кода), `*.view.ts` (тонкое поведение,
   `namespace $.$$ extends $.$eve_*`), `*.view.css.ts` (только отклонения), raw `*.view.css` (keyframes/media/
   переменные, скоуп `[eve_…]`), `*.test.ts` (сценарии `$mol_test` + conformance/категорийные suite
   **обязательно `$eve_testing_props_suite`** — базовый тест на каждое свойство (100% property-покрытие,
   механизм с negative control в `app/app.test.ts`, см. [AGENTS/testing.md](AGENTS/testing.md));
   без полного набора компонент не готов),
   `README.md` — «почему» (уровень боговского tooltip/kit README: замеры, грабли, альтернативы).
3. **API**: настройки — каналы с умолчаниями (`x?`), поведенческие опции именованные и с задокументированным
   дефолтом; варианты/размеры/цвета — атрибуты + `'@':` в css.ts, не зеркала CSS в API.
4. **Поведение/a11y**: чеклист [decisions/ariakit](decisions/ariakit/readme.md) (roving tabindex, disabled в двух
   формах, жизненный цикл открытости) + WAI-ARIA APG для роли/клавиатуры конкретного виджета; стилизация только по
   разрешённому списку `aria-*`/`data-*`.
5. **Композиты** собираются из ядер §4; роли ставим только при реализованной навигации.
6. **Ритуал**: демо-страница в `eve/app/page/components/<name>/` (с группировкой-заголовками из `TODO.md`),
   `web.audit.js` зелёный, сгенерированный `-view.tree/*.view.tree.js` просмотрен, локали вынесены.
7. **Сверка**: сценарии/пропсы — по antd (`TODO_COMPONENTS.md`), поведение — по Ariakit, составные части — по
   словарю Reka, стиль — по mol_skill.

## 9. Открытые вопросы

1. **bog-компоненты**: переносить под `$eve_*` (тонкий подкласс `$bog_builderui_*`), брать зависимостью на паки
   b-on-g, или писать с нуля по контракту? (dialog/toast/table/breadcrumb/sheet/sidebar/command/skeleton уже есть
   в `ui`/`builderui`, они активно развиваются upstream.)
2. **Суффиксы `?event`** в каналах событий: конвенция eve или убрать?
3. **Разделение неймспейса** (родовые травмы): оставить `$eve_*` только под UI, служебное (палитра, утилиты) —
   под отдельным префиксом? Решение в «100% будет вынесено».
4. **`$eve_text` vs antd Typography**: сколько вариантов шкалы, нужны ли `Title/Paragraph/Link`-эквиваленты,
   и как быть с `$mol_text` (у $mol нет типографических токенов).
5. **Table**: обёртка над `$mol_grid` (бог-подход) vs своя реализация на composite + виртуализация.
6. **Провод `=`** (view.tree): ждать стабилизации в $mol или экспериментировать.
7. **Пресеты темы**: как связать короткие пресеты `$mol_theme` (`wb-classic-dark`…) с моделью antd
   seed→map→alias→component в редакторе тем.
