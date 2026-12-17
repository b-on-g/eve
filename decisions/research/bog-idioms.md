# Идиомы view.tree и $mol-кода у b-on-g (bog) — исследование для плана ui-kit eve

Дата: 2026-12-17. Источники: shallow-клоны `github.com/b-on-g/*` в
`/private/var/folders/t1/_sty2rbn6mld5tk023km6xk40000gp/T/opencode/research/bog-repos/`,
исходники `$mol` в `/Users/zalesskiy.oleg/orca/workspaces/mam/mol`,
локальная копия eve в `/Users/zalesskiy.oleg/orca/workspaces/eve/brant`.

**Главный вывод:** канон современного $mol-кода у b-on-g зафиксирован в скилле
`mol_skill` (файлы `SKILL.md`, `references/STYLE.md`, `references/VIEW_TREE.md`,
`references/COMPONENTS.md`, `references/TESTS.md`) и в публичной документации
`https://b-on-g.github.io/smalljs/llms.txt`. Код в репозиториях этой канон
в целом подтверждает, с несколькими заметными отклонениями (см. ниже).

---

## 1. Репозитории (что кого)

Склонировано 12 репо в `bog-repos/`. Реестр всех паков:
`/Users/zalesskiy.oleg/orca/workspaces/mam/bog/bog.meta.tree` (150+ паков).

| Репо | Что это |
| --- | --- |
| **mol_skill** | AGENTS-скилл: полный свод правил $mol/MAM (STYLE, VIEW_TREE, COMPONENTS, TESTS, TROUBLESHOOTING, GIPER_BAZA, TAURI). **Ключевой документ для плана.** Код не содержит, только регламенты + примеры |
| **kit** | Дизайн-система «Canvas» поверх стокового $mol: тонкие подклассы `$bog_kit_*` над `$mol_button_*`, `$mol_string`, `$mol_card`…; токены `$mol_style_prop('bog_kit', …)` в корне пака (`kit/kit.ts`); каталог-витрина на `$mol_book2_catalog` в двух входах (сток / Kit) |
| **ui** | Набор композитных компонентов в духе shadcn/Radix/Carbon поверх стокового $mol: table (`$mol_grid`), command (палитра команд), sheet, sidebar, toast, breadcrumb, empty, skeleton, divider, badge, path-роутер + демо-приложение с PRD |
| **builderui** | Самый полный «shadcn-подобный» набор: button, card, dialog, tabs, toast, select, menu, breadcrumbs, badge, alert, avatar, progress, slider, skeleton, gallery, chart, field, tooltip + плагин-скин `$bog_builderui_skin` (lights/base/accent/radius/fonts) и `theme.css` с пресетами переменных + studio-приложение для настройки темы |
| **formigo** | Конструктор форм (builder, filler, submissions, export, ai) на `$mol_book2` + Гипер База; богатейший образец react-идиом в боевом приложении |
| **rich** | Редактор форматированного текста + вид рендера, модель `{text, entities}` (как Telegram entities), HTML только на границе (`rich/html`), README с точным API |
| **tooltip** | Плагин `$bog_tooltip_plugin`: CSS-подсказки через `title → data-mol-tip` и `::after`, clamp к краям окна через css-переменные, README с замерами и разбором граблей |
| **popup** | Плагин `$bog_popup_plugin` + фикс вёрстки для Chrome popup/окна (`$mol_style_attach` глобальный CSS) |
| **selection** | Плагин `$bog_selection`: Ctrl+A/C копирует *исходник* видов (`text()`), вешается на `plugins /`; README объясняет контракт «плагин объявляется в дереве того, чей узел он охраняет» |
| **effects** | Демо «12 сценариев useEffect на $mol» (реакция на хабровскую статью): производное состояние, mem/mem_key, выбор из списка, формы, ленивая инициализация, часы/сеть, отмена устаревших запросов. Идеальный учебник для eve-плана |
| **molefy** | Приложение «учёт расходов» на Гипер Базе: book/entry/ring/csv/sqlite/login; пример боевой структуры пака |
| **sample** | Мини-приложение-шаблон (`$bog_sample` на `$mol_book2`) с демо SEO-пререндера (`mol-prerender-action`), meta.tree |

**Не клонировал (лимит), но значимы в реестре:** `docs` (сайт-документация $mol по мотивам vuejs.org: лендинг, интерактивные lessons, tree-песочница — уже клонирован, включён выше по списку; в нём же живёт `$bog_docs_editor`),
`smalljs` — публичная книга документации (`b-on-g.github.io/smalljs`, канонический текст для людей),
`wire`, `max`, `flow`, `atelier`, `dock`, `molefy`(есть), `blitz`, `ssg`, `page`
— прикладные паки, идиомы те же, что уже описаны. Онлайн-канон:
`https://b-on-g.github.io/smalljs/llms.txt` (страницы `mental-model`, `views`,
`state`, `testing`, `troubleshooting`, `rosetta`, `cookbook`, `plugins`, `ghost`, `meta`).

---

## 2. Синтаксис view.tree: канон, старое → новое

### 2.1. Полная шпаргалка (mol_skill/references/VIEW_TREE.md + mol/view/view.lang.tree)

| Знак | Смысл | Пример |
| --- | --- | --- |
| `<= Name $Class` | под-вид/фабрика, настраивается строками | `<= Label $eve_text` |
| `<= prop` | значение берётся у хозяина (без класса = просто значение/примитив в контенте) | `sub / <= title` |
| `<=>` | двусторонняя связь мутабельных (`?`) свойств | `value? <=> query? \` |
| `=>` | экспорт свойства под-вида наверх | `transfer $obj amount? => amount?` |
| `wired = Calc result` | «провод» между двумя под-видами, ровно 2 токена | **пока не встречено в коде — экспериментально** |
| `/`, `/string`, `/$mol_view` | список, типизированный список | `rows <= rows /` |
| `*`, `*string` | словарь | `options *` |
| `^` | разворот словаря/свойства базы (сохранить унаследованные ключи) | `attr * \n\t\t^` |
| `@ \`T` | локализуемая строка (ключ уезжает в `.locale=en.json`) | `title @ \My app` |
| `\text` | сырая строка, `\` без текста = пустая | `label \`Badge` |
| `?` | изменяемое свойство (канал-геттер/сеттер) | `close? null` |
| `Name*`, `title*?` | мультиплексированное свойство (ключ) | `Row* $mol_view` |
| `null` | убрать под-вид/свойство | `Tools null`, `<= Action null` |
| `- \`текст` | комментарий, поддерево игнорируется | см. `button/button.view.tree:16` |

Значения: `true/false/null`, `+5`, `-Infinity`, `NaN`, `maybe null number|string`, `\`-строки
без экранирования. Табы, Unix-переводы, файл заканчивается переводом строки.

### 2.2. Синтаксис «старое → новое» (с путями)

**1. `name!key` → `name*` (единственная реально deprecated-форма в компиляторе!)**
Компилятор `$mol_view_tree2` печатает `Syntax … is deprecated. Use … instead`
(`/Users/zalesskiy.oleg/orca/workspaces/mam/mol/view/tree2/class/props.ts:17-26`).
Встречается в formigo/docs (AI-генерённый код):

```tree
# bog-repos/formigo/builder/field/field.view.tree:6-7  (СТАРОЕ)
	field_select!index null
	field_remove!index null
# каноническое
	field_select* null
```

**2. `sub \`строка` → `sub /` c примитивом/биндингом внутри.**
Старой формы `sub \` в bog и eve не осталось ни одной (0 вхождений), везде `sub /` (451 вхождение).
Современные короткие формы:

```tree
# bog-repos/effects/effects.view.tree:32-33
	sub / <= full_name \          # вычисляемое значение прямо в контенте
# bog-repos/docs/guide/lesson/lesson.view.tree:21
		sub / @ \Check             # локализуемая строка прямо в списке
# bog-repos/sample/sample.view.tree:11
			sub /
				\Welcome to the sample app   # примитив-текст как элемент sub
```

**3. Чейнинг на одной строке** — плотно используется в builderui/effects и не запрещён:

```tree
# bog-repos/builderui/dialog/dialog.view.tree:18
		<= Surface $bog_builderui_card sub /
			<= Surface_title $mol_view sub /
				<= title
# bog-repos/ui/command/command.view.tree:26
			rows <= result_rows /
```

**4. Делегация-цепочка `a <= b <= c default`** (мол-идиома, актуальна):

```tree
# mam/mol/string/string.view.tree
	placeholder <= hint_visible <= hint \
# eve/brant/button/button.view.tree:29
		title <= hint_safe <= hint \
```

**5. `attr *` обязательно с `^` первой строкой**, иначе словарь базы заменяется целиком
и пропадают `disabled`, `role`, `tabindex` (STYLE.md; проверить — аудит зелёный при этом).
В bog 25 из 35 `attr *` используют `^`; builderui/button, ui/command_item, вся eve — да;
`ui/badge`, `ui/toast`, `builderui/dialog`, `builderui/skin` — без `^` (там база пустая, но риск есть).

**6. Стилизация состояний через атрибуты, а не через пропсы-API.**
Вариант/тип/размер кладутся в словарь `attr *`, а CSS читает их селектором по атрибуту:

```tree
# bog-repos/ui/badge/badge.view.tree
	attr *
		bog_ui_badge_type <= type
```
```ts
// bog-repos/ui/badge/badge.view.css.ts
namespace $ {
	$mol_style_define( $bog_ui_badge, {
		'@': { bog_ui_badge_type: { success: { background: { color: '#22c55e1a' }, … } } },
	} )
}
```
Правило из STYLE.md: «Не зеркалить CSS в API» — `fit`, `repeat`, `position`, `color` не
заслуживают пропсов; динамика — через css-переменную `var(--bog_x)`, не инлайн-стилем.

**7. Каналы (`?`) и события.** Умолчание: канал объявляется `click? null`, наружу тянется
через `<=>`, события DOM собираются в `event *` с `^`:

```tree
# bog-repos/ui/command/command.view.tree:21-23
		event *
			keydown? <=> key_down? null
```
Хвостовые «подписи» вида `click?event`, `option_click*?event` (eve) разбираются тем же
`$mol_view_tree2_prop_signature` как обычные `?`/`*` — это лишь человекочитаемая метка
аргумента; в коде bog их нет, там просто `submit? null`. Компилятор их не ругает, но
для единообразия лучше `submit?` / `row_click*?`.

**8. Обработчики — `@ $mol_action`, вычисления — `@ $mol_mem`, коллекции — `@ $mol_mem_key`.**
Делегаты в реактивное хранилище НЕ оборачивать в `@ $mol_mem` (Circular subscription).

**9. Плагины вместо вариативных компонентов:** тема, тултипы, хоткеи, навигация, выделение —

```tree
# bog-repos/sample/sample.view.tree:2-3
	plugins /
		<= Theme $mol_theme_auto
# bog-repos/tooltip/README.md
	plugins /
		<= Tooltip $bog_tooltip_plugin
```

**10. `namespace $` / `$.$$`:** реализация вида — `namespace $.$$ { export class $bog_x extends $.$bog_x }`
(mol и все bog-паки). В тестах — строго `namespace $` c `Klass.make({ $ })`.
В CSS-файлах встречается и `$` (ui), и `$.$$` (kit, mol) — оба валидны, единообразия нет.

**11. Декораторы — с пробелом:** `@ $mol_mem`, `@ $mol_mem_key`, `@ $mol_action`.
Статистика: mol — 495 `@ $mol_*` против 10 `@$mol_*`; bog — 250 против 52 (без пробела в
formigo/docs); **eve — 3 против 114 (т.е. eve почти везде пишет `@$mol_mem` — отклонение от канона).**

### 2.3. Полный пример современного компонента (из effects)

```tree
# bog-repos/effects/effects.view.tree:78-86
$bog_effects_demo04 $bog_effects_card
	title \04. Согласование выбора со списком
	body /
		<= List $mol_list
			rows <= item_rows /
		<= Selected $mol_view
			sub / <= selection_label \
	Row* $mol_view
		sub /
			<= Pick* $mol_button_minor
				click? <=> select*? null
				sub / <= item_name* \
```

---

## 3. Конвенции модулей (mol_skill/references/STYLE.md + код)

**Структура модуля** (пер-папка = один класс, имя класса = путь):

```
bog/myapp/app/
  index.html        точка входа, <div mol_view_root="$bog_myapp_app">
  app.view.tree     разметка и биндинги — максимум кода живёт здесь
  app.view.ts       тонкий: фильтры, доменные объекты, мутации, pages()
  app.view.css.ts   стили-отклонения от темы ($mol_style_define)
  app.view.css      raw CSS: @keyframes, @media, content, значения css-переменных
  app.test.ts       тесты-сценарии
  app.meta.tree     мета модуля
  *.locale=ru.json  переводы рядом с модулем
```

**Именование:** `$bog_<pack>_<part>`, папки без `_`; свойства `snake_case`; под-виды с
Большой буквы (`Row*`, `Submit`); значения с маленькой. У eve своя ветка: `$eve_<part>` —
это нормально, но правило «имя = путь» стоит сохранить.

**Токены:** `$mol_style_prop('bog_kit', [...])` в **корне пака** (`bog/kit/kit.ts`), не в соседнем
модуле: порядок загрузки соседних модулей не гарантирован, аудит при этом зелёный,
получается ReferenceError. Комментарий там — редкий легальный JSDoc-случай (публичное API).

**Тема:**
* `$bog_builderui_skin` — плагин на корень, вешает атрибуты `bog_builderui_*`, значения —
  в raw `bog/builderui/theme.css` по селекторам `[bog_builderui_radius="medium"] { --…: .5rem }`;
  свойства: `lights` (system/light/dark), `base`, `accent`, `chart`, `radius`, `font_body`, `font_head`.
* `$bog_kit_shell` + `$bog_kit_lights`/`lights/pick` — своя тема на css-переменных + `$mol_theme_auto`.
* Атрибуты на корне через `attr *` с `^` больше не нужны — их вешает скин-плагин.
* raw `.css` скоупится селектором на свой корень `[bog_myapp]`, чтобы не задеть соседние
  $mol-приложения в одном бандле.

**Стили — только отклонения:** `$mol_view` уже `display: flex`; тема задаёт шрифты/цвета/отступы.
Правила записи `.view.css.ts`: `as any` запрещён, `rgba()` → `#rrggbbaa`, `padding/margin` объектом
`{top,right,bottom,left}`, `borderRadius` только строкой (токен — в развёрнутый `border: { radius }`),
`box.shadow` обязателен `spread`, единицы строкой, `'@'` для атрибутов, `':hover'` строковыми ключами,
под-компоненты только верхним уровнем. Raw `.view.css` — для @keyframes/@media/@font-face/content/переменных.

**Логика:** `.view.ts` тонкий — никакого создания компонентов в TS («`.make({})` с замыканиями —
обход реактивности»), методы 3-10 строк, сервисы только через `this.$` (DI для тестов),
`auto()` для побочных эффектов рендера, таймеры `$mol_after_timeout` (не голый setTimeout),
сеть синхронно `$mol_fetch.json()` из фибры, промис из `@ $mol_mem` возвращать нельзя.

**Условия/списки:** вместо if-рендеринга — метод-массив `sub / fields()` / `pages()`:

```ts
// bog-repos/mol_skill/references/STYLE.md
fields() {
	return [
		this.Master_block(),
		... this.ready() ? [ this.Password_block() ] : [ this.Hint() ],
	]
}
```
Убрать под-вид: `Tools null` в наследнике.

**Сборка/тулчейн:** `npm create view-tree-lsp@latest bog/myapp` (скаффолдер) +
`view-tree-lsp` (LSP, локализация `npx view-tree-lsp locale … --update`) +
`npx mam` дев-сервер + аудит `curl localhost:9080/<модуль>/-/web.audit.js` +
`-view.tree/*.view.tree.js` (сгенерированный код — источник правды) +
GitHub Actions: `b-on-g/mol-prerender-action` (SEO), `b-on-g/tauri-mol-workflow-template` (десктоп).

**Тесты** (references/TESTS.md): сценарий пользователя через методы вида,
`$mol_test({ 'name'( $ ) { const app = $bog_x_app.make({ $ }) … } })`, `namespace $`,
`$mol_assert_equal/like/ok/not/fail`, моки сервисов через контекст `$`, jsdom для DOM,
CDP / `$bog_rec` для геометрии. Без селекторов/Playwright.

**Коммиты:** `$bog_myapp_nav: keyboard navigation` — имя модуля, двоеточие, факт.
**Комментарии:** по канону — не пишутся (исключение: однострочный JSDoc у публичного API).
*Фактически* kit/rich/tooltip пишут развёрнутые художественные комментарии-обоснования
(design-дескрипшены, разборы граблей с замерами) — это заметно сильнее, чем «не пишем»,
и, видимо, допустимо для дизайн-системы/библиотек (README + комментарии про «почему»).

---

## 4. Новые/экспериментальные приёмы b-on-g

1. **`.view.tree` без логики в TS вообще** — композиция, биндинги и каналы полностью в дереве
   (STYLE: «Если всё описано в дереве, `.view.ts` не нужен»), компонент-«пустышка» из одного
   дерева-наследника: `$bog_kit_button $mol_button_minor` (0 строк TS, всё в css.ts).
2. **Провод `=` между под-видами** (`wired = Calc result`, ровно два токена) — описан в
   `mol_skill/references/VIEW_TREE.md`, в коде репозиториев пока не встречено (0 вхождений).
   Для eve: считать «на вырост», не опираться в плане.
3. **Скины/пресеты как плагины с атрибутами + raw `theme.css`** — вся вариативность темы
   (lights/base/accent/radius/fonts) выносится из TS/CSS-in-TS в css-переменные и атрибуты.
4. **Глобальные поведения как плагины приложения:** `$bog_tooltip_plugin`, `$bog_popup_plugin`,
   `$bog_selection`, `$bog_builderui_skin`, `$bog_theme_auto`, `$bog_favicon` — один плагин
   на корень, ноль пропсов у каждого компонента.
5. **«Каталог сток/дизайн» в одном приложении** (kit): наследование целого приложения и
   подмена контекста `static override Root(id) { view.$ = this.$.$bog_kit_context() }` —
   витрина stock vs theme переключается вкладкой.
6. **`-view.tree/*.view.tree.js` как отладочный источник правды** + зелёный веб-аудит —
   обязательный ритуал («чинить всё»).
7. **`$bog_rec_*`** — запись/реплей сессий и фаззер для геометрических тестов.
8. **Доменная модель отдельными папками** (`talks/domain`, `rich/content` как чистая модель
   `{text, entities}` + чистые функции `trim/slice/replace/insert`) — вид работает с объектами.

---

## 5. Готовые UI-компоненты b-on-g (пересечение с TODO_COMPONENTS eve)

| Компонент | Где у b-on-g | Есть в eve? |
| --- | --- | --- |
| Button (варианты) | `$bog_kit_button*`, `$bog_builderui_button` (variant via attr) | есть `$eve_button` |
| Card | `$bog_kit_card`, `$bog_builderui_card` | есть `$eve_card` |
| Badge/Chip | `$bog_ui_badge`, `$bog_builderui_badge`, `$bog_kit_chip` | есть chip/badge |
| Tabs | `$bog_builderui_tabs`, `$mol_deck` | есть `$eve_tab` |
| Dialog | `$bog_builderui_dialog` (showed?, backdrop, confirm) | **нет → взять** |
| Toast | `$bog_ui_toast` + `$bog_ui_toast_manager`, `$bog_builderui_toast` | **нет → взять** |
| Tooltip | `$bog_tooltip_plugin` (плагин, чистый CSS) + `$bog_builderui_tooltip` | **нет → взять плагин, не компонент** |
| Popover/Popup | `$mol_pop`, `$mol_pick`, `$bog_popup_plugin` | **нет → использовать сток + плагин** |
| Table/Grid | `$bog_ui_table` поверх `$mol_grid` (sort, select, inline edit) | **нет → взять** |
| Command palette | `$bog_ui_command` | **нет** |
| Sidebar | `$bog_ui_sidebar(+item)` | **нет** |
| Sheet (drawer) | `$bog_ui_sheet` | **нет** |
| Breadcrumb | `$bog_ui_breadcrumb`, `$bog_builderui_breadcrumbs` | **нет → взять** |
| Empty state | `$bog_ui_empty` | есть `$eve_empty` |
| Skeleton | `$bog_ui_skeleton`, `$bog_builderui_skeleton` | **нет** |
| Divider | `$bog_ui_divider`, `$bog_builderui_div` | **нет (мелочь)** |
| Select/Field/Menu | `$bog_builderui_select/field/menu`, `$mol_select`, `$mol_form_field` | частично input/logical |
| Progress/Slider | `$bog_builderui_progress/slider` | slider есть |
| Chart/Gallery | `$bog_builderui_chart/gallery` | — |
| Avatar | `$bog_builderui_avatar`, `$mol_avatar` | есть |
| Rich text | `$bog_rich_edit`, `$bog_rich_render` | **нет → переиспользовать** |
| Роутинг | `$bog_builderui_router` (path), `$bog_ui_router/path`, `$mol_book2_catalog`, `$mol_state_arg` | app/page |
| Тема | `$bog_builderui_skin`+`theme.css`, `$bog_kit_*` tokens, `$bog_theme_auto/toggle/picker` | eve/theme, eve/palette |
| Формы (builder) | formigo (builder/filler/submissions/export/ai) | — |

→ В план eve: **dialog, toast, tooltip, breadcrumb, table, sheet, sidebar, command, empty/skeleton**
либо переносить/обёртывать (`$eve_dialog` как тонкий подкласс `$bog_builderui_dialog`), либо
признать зависимость от паков b-on-g. Дублировать логику тултипа/попапа/выделения в компоненты
не нужно — это плагины.

---

## 6. Что в eve сейчас выглядит устарело/отклоняется от канона

Проверено по `/Users/zalesskiy.oleg/orca/workspaces/eve/brant`:

1. **`@$mol_mem` без пробела** — 114 вхождений против 3 с пробелом; канон mol и bog —
   `@ $mol_mem` с пробелом. Косметика, но для авто-рейдов/LSP-сниппетов лучше выровнять.
2. **`as any` в `.view.css.ts`** — прямое нарушение канона («ошибка TS означает неверную форму»):
   `tab/tab.view.css.ts` — `borderBottom: { … } as any`. Найти все (grep `as any`) и переписать
   в допустимую форму.
3. **Своя реализация вместо подкласса стока:** `button/button.view.tree` повторно реализует
   `$mol_button` (sub/attr/event/speck целиком). b-on-g-канон — `$bog_kit_button $mol_button_minor`
   (дерево пустое, всё в css.ts) или `$bog_builderui_button $mol_button_minor` + `attr *` вариант.
   Дублирование event-цепочек (`activate/clicks/key_press`) ломается при эволюции стока.
4. **`?event` / `*?event` суффиксы** (`click?event`, `option_click*?event`) — валидны, но в bog
   не используются; выглядят как пережиток вручную проставленных типов-аргументов. Решить:
   либо принять как локальную конвенцию (она читаема), либо свести к `click?`.
5. **Комментарии в `.view.tree`** (`- потом подумать…`, `- без понятия…`) — по канону комментарии
   удаляются, задачи живут в TODO. Не критично, но см. STYLE.md.
6. **`attr *` в eve уже с `^`** — хорошо, соответствует канону (это в eve сделано правильно).
7. **Декораторы `@ $mol_action` для обработчиков** — eve использует их правильно, канон тот же.
8. **AGENTS-доки eve** (`brant/AGENTS/`) уже содержат переводы ключевых концепций
   («декларативная композиция», «каналы», «размеры и отступы») — они согласуются с mol_skill;
   чинить надо не идеи, а соответствие кода.

## 7. Рекомендации «что принять в план eve»

1. **Зафиксировать mol_skill как канон стиля**: взять `STYLE.md`, `VIEW_TREE.md`, `COMPONENTS.md`,
   `TESTS.md` за основу AGENTS-раздела плана, сопоставить с `brant/AGENTS/AGENTS.md`
   (не противоречат, но eve-файл местами описывает старый уклад: `.view.css` вместо
   `.view.css.ts`, ручное создание проекта вместо `npm create view-tree-lsp`).
2. **Стили: слои токенов вместо хардкода.** Модель kit (корневой `$mol_style_prop`-файл +
   raw-переменные темы) + builderui (скин-плагин + `theme.css`-пресеты) прямо закрывают цель
   eve «редактор тем» (README): редактор = генератор атрибутов/переменных, а не TS-кода.
   eve/palette + eve/theme можно строить поверх `$bog_builderui_skin`-подобного плагина.
3. **Компонент = тонкий подкласс стока + css-отклонения (+ `attr *` для модификаторов).**
   Минимум `.view.ts`; варианты (`variant/size/colors`) — атрибуты + `'@'` в css.ts
   (как `$bog_builderui_button`), не пропсы-API «зеркалящие CSS».
4. **Состояния и динамика — css-переменные**, не инлайн-стили; псевдо/медиа/keyframes/content —
   в raw `.view.css` со скоупом `[eve_…]`.
5. **События/каналы:** `click? null` + `<=>` наружу, `event *` с `^` для DOM-событий;
   обработчики `@ $mol_action`, вычисления `@ $mol_mem`/`_key`, `auto()` для побочек;
   депрекейт `!key`-синтаксиса (в eve его нет — не заводить).
6. **Тесты-сценарии как в TESTS.md** (`Klass.make({ $ })`, `$mol_assert_*`, моки через `$`),
   по одному сценарию на фичу рядом с модулем — eve/palette уже содержит `palette.test.ts`,
   продолжать в этом ключе.
7. **Оснастка:** view-tree-lsp, web.audit.js в ритуал, пререндер-акшен для демо-страниц,
   коммиты `$eve_part: что сделано`.
8. **Не изобретать:** тултип/попап/выделение/хоткеи — плагины b-on-g; таблицу, диалог, тост,
   бредкрамб, шит, сайдбар — переносить/адаптировать из ui/builderui под `$eve_*`-имена
   (или подключать паки напрямую — решение за планом; при переносе — честная синхронизация
   с upstream, у b-on-g эти модули активно развиваются).
9. **Документировать «почему» в README компонента** (уровень tooltip/kit README: замеры,
   грабли, альтернативы) — это фактический стандарт качества b-on-g, сильнее их же правила
   «без комментариев».
10. **Ссылки для разработчиков eve:** `https://b-on-g.github.io/smalljs/llms.txt` →
    `mental-model`, `views`, `state`, `testing`, `troubleshooting`, `cookbook`, `plugins`, `ghost`;
    скилл `b-on-g/mol_skill` как AGENTS-инструкция для агентов.

---

## Приложение А. Ключевые пути файлов

* Канон: `bog-repos/mol_skill/{SKILL.md,references/STYLE.md,references/VIEW_TREE.md,references/COMPONENTS.md,references/TESTS.md,references/TROUBLESHOOTING.md}`
* Грамматика view.tree: `mam/mol/view/view.lang.tree`; deprecated-проверки: `mam/mol/view/tree2/class/props.ts`, `mam/mol/view/tree2/prop/{signature,parts}.ts`
* Современные примеры: `bog-repos/effects/effects.view.tree` + `effects.view.ts` (12 паттернов),
  `bog-repos/builderui/dialog/dialog.view.tree`, `bog-repos/builderui/skin/skin.view.tree` + `builderui/theme.css`,
  `bog-repos/kit/kit.ts` + `kit/button/button.view.css.ts`, `bog-repos/ui/badge/*`, `bog-repos/ui/table/table.view.tree`,
  `bog-repos/rich/README.md`, `bog-repos/tooltip/README.md`, `bog-repos/selection/README.md`
* Сток $mol для сравнения: `mam/mol/string/string.view.tree`, `mam/mol/button/button.view.tree`
* eve: `eve/brant/button/button.view.tree`, `eve/brant/tab/{tab.view.tree,tab.view.css.ts}`, `eve/brant/AGENTS/`, `eve/brant/TODO_COMPONENTS.md`
