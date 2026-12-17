# Разбор фреймворка $mol для плана ui-kit (дизайн-системы)

Ресурсы: рабочая копия `hyoo-ru/mam` (subdir `mol`) в `/Users/zalesskiy.oleg/orca/workspaces/mam/mol`,
docs `mol/*/readme.md`, генератор view.tree `mol/view/tree2/to/js/js.ts`, тесты генератора.
Внимание: каталоги `mol/`, `hyoo/` в этой рабочей копии — untracked (git submodule-less), поэтому
`git log -- mol/` пуст; история git недоступна, «старое/новое» определено по маркерам deprecation,
легаси-тестам генератора и сосуществующим форматам файлов в самом коде.

Масштаб репо: 248 модулей верхнего уровня в `mol/`, 362 «настоящих» `*.view.tree` компонентов
(ещё ~7700 файлов — иконки в `mol/icon/**`), 198 `*.view.ts`, 127 `*.view.css` + 64 `*.view.css.ts`,
123 каталога `demo/`, 166 `*.locale=*.json`. Ниже — всё, что нужно для плана ui-kit.

--------------------------------------------------------------------------------
## 0. Короткая архитектура $mol (контекст для ui-kit)

- **MAM-модуль = каталог.** FQN двунаправленно мапится в путь: `$mol_button` → `mol/button/`,
  `$eve_card` → `eve/card/`. Импортов нет — билдер (`mol/build`) сам находит зависимости по FQN
  в `.ts`/`.view.tree`, по `[mol_xxx_yyy]`/`--mol_xxx` в `.css`. Источник: `mol/build/build.node.ts`,
  `AGENTS.md`.
- **Реактивность** — `$mol_wire` (авто-трекинг зависимостей + жизненный цикл через подписки).
  UI-компоненты — это чистые функции свойств (`name()` etc.), не «модели + представления».
- **Слои файла на компонент** (берутся все, что есть):
  `x.view.tree` (декларативное описание) → генерится `x/-view.tree/x.view.tree.d.ts|js` в `namespace $`;
  `x.view.ts` — поведение в `namespace $.$$`, класс-наследник `extends $.$x`;
  `x.view.css` | `x.view.css.ts` — стили; `x.test.ts` — тесты; `demo/` — демка-каталог.
- **DI через контекст `this.$`.** Всё, что создаётся, создаётся как `new this.$.$mol_string()` —
  дочерние классы берутся из ambient-контекста (см. `$mol_ambient`). Практически: любой модуль
  переопределяется в `$.$$` (рантайм-оверрайд) или через DI-подмену `$.$mol_xxx = MyImpl`.
- **Явные примеры форматов**: см. `AGENTS.md` («TypeScript Module» vs «TypeScript Module with
  runtime overrides: `namespace $.$$`») и `mol/readme.md` (hello-world, 3 формата override —
  через view.tree, через `.view.ts`, через `$mol_row.make({...})`).
- **Неявная BEM-атрибутация**: каждый элемент получает атрибут `[mol_page_head]` и т.п.
  (`$mol_view.attr_static()`, `mol/view/view/view.tsx`). Это селекторы для стилей.
- **Демо-каталог**: `demo/`-компоненты наследуют `$mol_example_small|$mol_example_large`
  (`mol/example/`) с полями `title`, `tags /string`, `aspects /string` — это «сторибук» mol.hyoo.ru.

--------------------------------------------------------------------------------
## (а) ИНВЕНТАРИЗАЦИЯ UI-КОМПОНЕНТОВ

Условные обозначения свойств: `value?` — stateful (`next?`); `id*` — мульти-свойство (ключ);
`<=`, `<=>`, `=>` — бинды (см. §1).

### 1. Базовое

| Модуль | Что делает | Ключевые свойства/фичи |
|---|---|---|
| `$mol_view` (`mol/view/view/view.tsx`) | Класс-база всех виджетов: реактивный ленивый рендер | `dom_name`, `sub()`, `attr/field/style/event`, `focused?`, `plugins`, `theme?`, `minimal_height`, `bring()`, `ensure_visible()`, `view_find()` |
| `$mol_object2` | Небазовый «просто объект» (не DOM) | для моделей |
| `$mol_ghost` | Обёртка без своего DOM (наследует DOM родителя) | `Sub` |
| `$mol_filler` | Lorem ipsum, тест-контент | `min_symbols` |
| `$mol_status` | Строка статуса/ошибки | `status <= title`, `message` |
| `$mol_speck` | Эмблема-статус/«бейдж» (атомарный прямоугольный чип) | `value`, `theme` |
| `$mol_svg/**`, `$mol_icon` | SVG-база и набор иконок (material icons как `$mol_icon_*`) | — |
| `$mol_image` | `<img>` | `uri`, `title→alt`, `hint→title`, `loading=lazy`, `decoding=async`, `cors`, события `load?` |
| `$mol_image2` | Адаптивная картинка (aspect-ratio, background) | `links`, `aspect` |
| `$mol_avatar` | SVG-заглушка/идентикон | `id`, `path`, `view_box` |

### 2. Контролы (ввод/действия)

| Модуль | Что делает | Ключевые свойства |
|---|---|---|
| `$mol_button` | Кнопка-база (div+role) | `enabled`, `click?`, `event_click?`, `title`, `hint`, `status?` (ошибка→`Speck`), `role=button`, `tabindex`, Enter→activate |
| `$mol_button_major/minor` | Варианты приоритета | наследники button |
| `$mol_button_open/download/copy/share/typed` | Кнопки-действия на файлах/буфере | `files?`, `value` и т.п. |
| `$mol_check` | Чекбокс-база (наследует `$mol_button_minor`) | `checked?`, `label`, `title`, `Icon`, `aria-checked`, `role=checkbox`, `mol_check_checked` attr |
| `$mol_check_box/icon/expand` | Материальный бокс/голая иконка/треугольник expander | `Icon`, `expandable`, `level` + `level_style` |
| `$mol_check_list` | Группа чекбоксов (лесенка вариантов) | `dictionary *`, `Option*`, `options *`, `keys /string`, `option_enabled*` |
| `$mol_check_group` | Несколько боксов в одну строку | `checks /$mol_check`, `full` |
| `$mol_switch` | Радиогруппа (табы/варианты) | `value?`, `dictionary`, `options` (наследует check_list) |
| `$mol_string` | Однострочный input | `value?`, `hint`, `enabled`, `length_max`, `spellcheck`, `autocomplete`, `selection?`, `keyboard` (inputMode), `enter` (enterkeyhint), `submit?`, `type?` |
| `$mol_password` | Поле пароля + toggle «показать» | `value?`, `type`, `checked?` (показ) |
| `$mol_number` | Числовое поле с кнопками ± | `value?`, `value_min/max`, `precision`, `boost` (pageUp/Down), hotkeys up/down |
| `$mol_textarea` | Многострочный редактор (stack: edit + `mol_text_code` подсветка) | `value?`, `highlight`, `syntax`, `symbols_alt*`, `selection?`, `submit_with_ctrl` |
| `$mol_format` | Маскированный ввод (`mask ___.___.___.___`) | `allow`, `mask*`, `keyboard` |
| `$mol_phone` | `$mol_format` под телефон | `mask` +`\+___ (___) ___-__-__` |
| `$mol_search` | Стока поиска с попапом саджестов (pop) | `query?`, `suggests /string`, `suggest_select*?`, `Suggest*` + `$mol_dimmer` подсветка, Escape→clear, `$mol_nav` |
| `$mol_suggest` | search-обёртка (query= value) | — |
| `$mol_select` | Селект с поиском и попапом | `value?`, `dictionary *`, `options /string`, `Option_row*`, `option_label*`, `Filter`, `Nav` (стрелки), `trigger_enabled` |
| `$mol_pick` | База «попап по клику» (select/date и т.п.) | `showed?`, `Trigger`=`$mol_check`; Escape закрывает |
| `$mol_pop` | Пузырь у якоря (13 выравниваний, auto-flip, RTL) | `showed?`, `Anchor`, `bubble_content`, `align`, `prefer`, `height_max`, `popover=manual` |
| `$mol_pop_over` | Тултип по hover (pop база) | `hovered?` |
| `$mol_hint` | Раскрывающаяся подсказка-чек | `dictionary *` |
| `$mol_link` | `<a>` | `uri`, `target`, `hint`, `current`, `arg *` (state_arg), `click?`, `file_name` (download) |
| `$mol_link_iconed/lazy/calendar...` | Иконизированный ленивый линк | `content` |
| `$mol_button_open` etc. | см. выше | |

### 3. Формы

| Модуль | Что делает | Ключевые свойства |
|---|---|---|
| `$mol_form` | Форма: поля + submit + статус | `submit_allowed`, `submit?`, `save?`, `errors *string`, `message_done`, Ctrl+Enter→submit |
| `$mol_form_field` | Поле с лейблом и ошибкой валидации | `bids /string` (правила), `label`, `state` (`bid` attr `mol_form_field_state`) |
| `$mol_form_group` | Группа полей | — |
| `$mol_form_draft` | Привязка формы к объекту-модели, dirty-state, reset | `model`, `value*?`, `value_str*?`, `value_bool*?`, `value_number*?`, `state_pick*?`, `reset?`, `done?` |

### 4. Layout

| Модуль | Что делает | Ключевые свойства |
|---|---|---|
| `$mol_list` | Вертикальный ленивый список (виртуализация по viewport) | `rows /$mol_view`, `item_height_min*`, `item_width_min*`, `render_visible_only`, `render_over`, `Gap_before/after` |
| `$mol_infinite` | Бесконечный список с подгрузкой | `before*`, `after*`, `row_ids?` |
| `$mol_row` | Строка с переносами и gap (`flex-wrap`, `gap: var(--mol_gap_block)`) | `sub` |
| `$mol_bar` | Группа контролов как один контрол | `sub` |
| `$mol_tiler` | Плитка со «сбалансированными» переносами | `items` |
| `$mol_hor` / `$mol_stack` | Ряд / наложение в одну ячейку grid | `sub` |
| `$mol_page` | Страница: header/h1/tools + scroll body + footer | `title_content`, `head`, `body`, `foot`, `tools`, `Logo` |
| `$mol_scroll` | Скролл-контейнер с позицией в state | `scroll_top?`, `tabindex -1` |
| `$mol_section` | Секция с заголовком (h1..h6 по `level`) | `level`, `title`, `head`, `content`, `title_dom_name` |
| `$mol_labeler` | Лейбл + контент | `label`, `content`, `title` |
| `$mol_expander` | Раскрывающаяся группа (check_expand) | `expanded?`, `expandable`, `label`, `content` |
| `$mol_book` | Горизонтальный стек «страниц» (адаптив) | `pages /$mol_view`, `Page*`, `Touch` swipe, `Meter` |
| `$mol_book2` | Adaptive book: drawer/dialog/panel по размеру | `pages`, `Placeholder`, `Spread*` |
| `$mol_deck` | Вкладки (switch + контент) | `items /$mol_view`, `current?`, `switch_options` |
| `$mol_grid` | Таблица/дерево (th/cells, иерархия) | `row_ids /string[]`, `col_ids`, `records *`, `row_height`, `hierarchy`, `Cell*/Row*/Col_head*`, `Cell_branch` (expand) |
| `$mol_gallery` | Галерея-сплит по осям | `items`, `Side*`, `side_size*` |
| `$mol_frame` | iframe-обёртка | — |
| `$mol_image/$mol_image2/$mol_canvas/$mol_plot/**`, `$mol_chart` | рисование/графики | `paint`, `$mol_plot_*` |

### 5. Сложные/готовые паттерны

| Модуль | Что делает | Ключевые свойства |
|---|---|---|
| `$mol_card` | Карточка: контент + статус-строка | `content`, `title`, `status`, `mol_card_status_type` |
| `$mol_chip` | Чип/пилюля | `hint`, `title` |
| `$mol_text` | Markdown-подобный рендер текста (paragraph, quote, header, list, table, code, link, embed) | `text`, `highlight`, `uri_base`, `flow_tokens` |
| `$mol_text/code`, `$mol_text/list`, `$mol_paragraph`, `$mol_dimmer` | Код с подсветкой/нумерацией, типографика абзацев (`line_height`, `letter_width`, `width_limit` — раскладка по ширине), подсветка подстроки | `haystack`, `needle`, `parts` |
| `$mol_status/$mol_speck` | статус-строка и бейдж | |
| `$mol_message` | Комментарий: аватар, имя, момент, текст | `avatar`, `name`, `moment $mol_time_moment`, `text` |
| `$mol_attach` | Превью вложений + кнопка добавления | `items? /string`, `Item*`, `files?` |
| `$mol_cost` | Вывод цены | `value`, `prefix`, `postfix` |
| `$mol_date` | date picker (pick + форматированное поле + календарь) | `value?`, `day_selected*`, `day_click*?` |
| `$mol_calendar` | Месяц-таблица | `weeks`, `Week*`, `Day*`, `day_selected*/day_today*/day_holiday*/day_ghost*`, `theme?` |
| `$mol_chat` | GitHub-комментарии (iframe) | `seed` |
| `$mol_embed_native/pdf/rutube/YT...`, `$mol_video_player/camera`, `$mol_audio_*` | медиа | `uri?`, `playing?`, `volume?`, `zoom?` |
| `$mol_code` | Сканер штрихкодов (QR/EAN...) + ручной поиск | `value?`, `format` |
| `$mol_toolbar` | Полоса инструментов с expand | `expanded?`, `items` |
| `$mol_portion` | Индикатор «съеденной» части (прогресс) | |

Примечания для ui-kit:
- Радио-кнопки `$mol_radio` в mol нет — роль играет `$mol_switch` (и `$mol_check_list`).
- Tooltip — `$mol_pop_over` (hover) + `hint`→`title` attr у большинства контрол.
- Badge — ближе всего `$mol_speck` (и `$mol_chip`); «alert/toast» — `$mol_status`/`$mol_message`.
- Модального диалога и focus trap нет; попап — `$mol_pop`/`$mol_pick` (см. §3 a11y).
- Прогресс-бара нет (загрузка показывается мерцающим `[mol_view_error="Promise"]`,
  см. `mol/view/view/-css/view.css.ts`).

--------------------------------------------------------------------------------
## (б) ГРАММАТИКА view.tree И ИДИОМЫ: что современное, что устаревшее

### 1. Синтаксис (актуальный в 2024–2026)

Полный набор спец-символов — из `mol/view/view.lang.tree` и «All special chars» `mol/view/readme.md`:

- `-` — комментарий/отключённое поддерево
- `$` — префикс имени компонента (FQN) `$mol_button`
- `/` — массив, с опциональным типом элемента: `sub /$mol_view`, `options /string`, `values /number`,
  `fields /$mol_form_field`, `*` для словаря в типе (`item / *`)
- `*` — словарь (маппинг ключ→значение): `attr *`, `dictionary *`; `^` — наследование/спред из супера
  (`attr *`, внутри `^` ⟹ `super.attr()`, локально 111 вхождений `^` в mol)
- `\text` — сырая строка до конца строки (экранирования нет!), `\` без значения — пустая строка
- `@ \text` — локализуемая строка ⟹ `$mol_locale.text( '$klass_prop' )`, текст выносится в
  `x.view.tree.locale=en.json` (166 файлов локали), поддержка RTL (`$mol_locale.langs_rtl`)
- `<=` — «прочитать» значение (однонаправленная подача владельцу/под-компоненту); цепочка
  `a <= b <= c? <= d? 0` ⇒ fallback-цепочка: `a()` возвращает `b()`, `b()` ↓ `c()`, `c()` ↓ `d()`
  (тест `Left bind chaining`, `mol/view/tree2/to/js/test/js.left.test.ts`, пример real:
  `title <= hint_safe <= hint \` в `mol/button/button.view.tree`)
- `<=>` — двухсторонний бинд: под-компонент полностью делегирует свойство владельцу
  (`value? <=> name? \`), генерирует `obj.value = next => this.name(next)`
- `=>` — алиас свойства под-компонента наверх: `Title => Page_title` ⇒ `Page_title(){ return this.Page().Title() }`
- `value?` — свойство с сеттером (`next?`), компилируется в `@ $mol_mem name(next?)`; без `?` — read-only
- `id*` — мульти-свойство (мультиплексированное): первый аргумент `id`, `@ $mol_mem_key`;
  `id*?` — и ключ, и сеттер. Порядок строго `name*?` (регэксп `mol/view/tree2/prop/signature.ts`);
  тест `wrong order` (`some_bla?*`) — ошибка генерации
- `<= Name $mol_class` — именованный суб-компонент; неименованный инлайн-компонент в списке — ошибка:
  `Sub component must be named ... use <= Name $mol_class` (`js.ts:209`)
- инстансы: `List $mol_list_demo_tree` — тело под-нода переопределяет свойства экземпляра
- `null`, числа, `true/false`, `+Infinity`, `NaN` — литералы как есть

Сами списки: **явный `/` обязателен**. Просто вложенные строки — это НЕ массив, а цепочка
делегирования/оверрайда одного свойства (`a <= b <= c`). Единый «современный» печатный стиль —
под-строки элементов списка под `sub /` через `<= Name ...`, а не «слепой» поток строк.

### 2. Что LEGACY / устарело в грамматике

| Старое | Новое | Где видно |
|---|---|---|
| `task_title!key` / `Task_row!key` (символ `!` для ID) | `task_title*`, `Task_row*` | «Note: There is old way... instead of `*` you can write `!id`» — `mol/view/readme.md` |
| укороченные ключи `Some*default`, `Some*k?v` | только `*` / `*key` ? `*?`; ровно в порядке `name*?` | тесты `'legacy indexed'`, `'legacy indexed value'` — `mol/view/tree2/prop/parts.test.ts` |
| ручное написание неименованных компонентов в списках | `<= Name $mol_class` | ошибка генератора `mol/view/tree2/to/js/js.ts:209` |
| старый способ описания «плагины» как отдельный оператор (исторически `<`-подобные формы) | `plugins /` + `<= Name $mol_plugin` в любом месте (селект, поиск, book) | `mol/string/string.view.tree` (Submit $mol_hotkey), `mol/select/select.view.tree`, `mol/book/book.view.tree` |
| `$mol_hotkey` | `$mol_hotkey2` (словарь `action *`, `ctrl_enter?` etc.) | «**Deprecated** Use `$mol_hotkey2`» — `mol/hotkey/readme.md` |
| `$mol_atom2_*` | `$mol_wire_probe`, `$mol_wire_field` | `@deprecated` в `mol/atom2/atom2.ts` |
| `$mol_mem2`, `@ $mol_atom2` | не существуют/удалены | нет в коде (только легаси-комментарий `mol/state/shared/shared.ts:279`) |
| `namespace $.$$` с `extends $mol_...` напрямую | `namespace $.$$ { export class $x extends $.$x }` | ВСЕ 197 `.view.ts` в mol используют `extends $.$mol_xxx` (см. `AGENTS.md`: namespace `$` и `$$` в рантайме одно) |
| `.view.css` с `[mol_xxx]`-селекторами и `var(--mol_theme_*)` | `.view.css.ts` с `$mol_style_define( $mol_page, {...} )` + `$mol_theme.text/$mol_gap.block` | см. §4 «стили» |
| `theme \$mol_theme_accent` (строка вместо токена) | `$mol_theme.*` | `mol/speck/speck.view.tree` — след старого обычая |
| старый формат записи компонентов `namespace $.$$.view`/JAM.JS | `.view.tree` + `.view.ts` | `mol/readme.md` (quick start) |

### 3. Формат файлов и переопределение методов

- `**.view.tree` → генератор (`$mol_view_tree2_to_js`) кладёт `x/-view.tree/x.view.tree.js|d.ts` —
  класс регистрируется в `namespace $`: `($.$mol_button) = class $mol_button extends ($.$mol_view) {...}`.
  Типы в `.d.ts` усиливаются `$mol_type_enforce` (сверка сигнатур между бинденными свойствами!
  см. `mol/button/-view.tree/button.view.tree.d.ts`).
- **Рукописное поведение — в `x.view.ts` в `namespace $.$$`** (образец `mol/button/button.view.ts`):
  ```ts
  namespace $.$$ {
      export class $mol_button extends $.$mol_button {
          disabled() { return !this.enabled() }
          @ $mol_action
          override event_activate( next: Event ) { ... }
      }
  }
  ```
  Интерфейс класса из `.view.tree` и реализация из `.view.ts` **склеиваются билдером** (view.ts
  подхватывает `-view.tree` зависимостью, `mol/build/build.node.ts:1615`).
- `$mol_row.make({ sub: ()=> [...] })` (fluent-оверрайд через литерал) — по-прежнему валидный путь
  для «одноразовых» переопределений (пример прямо в `mol/readme.md`), внутри всё тот же `namespace $`.
- Регистрация экземпляра через DI: генератор всегда печатает `new this.$.$mol_string()` —
  см. `mol/view/tree2/to/js/test/ex/-view.tree/bidi_with_default_object.view.tree.js`. Это
  «бесплатный» DI: подмена любой зависимости через контекст (`this.$`), тесты через `$make({$})`.
- Декораторы в сгенерированном JS печатаются *постфактум* (совместимость с TS5 decorators):
  `($mol_mem(( $.$Foo.prototype ), "owner"))`.
- Общий стиль новых модулей: `namespace $ { export class ... }` для «просто TS», `namespace $.$$`
  для runtime-оверрайдов (регламент `AGENTS.md`).

### 4. Декораторы: что современное

| Декоратор | Что это | Современность |
|---|---|---|
| `@ $mol_mem` (=`$mol_wire_solo`) | реактивный мемоизированный solo-геттер/сеттер | ✅ основной (585 вхождений) |
| `@ $mol_mem_key` (=`$mol_wire_plex`) | то же для мульти-свойств (`name(id, next?)`) | ✅ (258) |
| `@ $mol_action` (=`$mol_wire_method`) | метод, выполняемый в фибере, void | ✅ (108) |
| `@ $mol_mem_cached` (=`$mol_wire_probe`) | чтение без подписки | ✅ |
| `@ $mol_memo.field` / `@ $mol_memo.method` | не реактивная мемоизация (используется в `$mol_view`: `dom_name`, `attr_static`) | ✅ |
| `@ $mol_wire_sync/$mol_wire_async` | прокси async↔sync API | ✅ |
| `$mol_atom2_value/field/autorun` | старое поколение | ❌ `@deprecated` → `$mol_wire_probe/field`, `$mol_after_frame` |
| `$mol_mem2` | не существует | ❌ |
| fluent `.make({...})` | factory+override литерал | ✅ |

### 5. Стилизация: современный путь vs старый

**Современный — CSS-in-TS (`$mol_style`), `x.view.css.ts`:**
образец `mol/page/page.view.css.ts`:
```ts
namespace $.$$ {
    const { per , rem } = $mol_style_unit
    const { hsla, blur } = $mol_style_func

    $mol_style_define( $mol_page , {
        display: 'flex' ,
        color: $mol_theme.text ,
        Head: {                       // BEM-element [mol_page_head]
            padding: $mol_gap.block ,
            background: { color: $mol_theme.card } ,
            border: { radius: $mol_gap.round } ,
            '@media': { 'print': { ... } } ,
        } ,
        '>': { $mol_view: { ... } } , // child components
    } )
}
```
Генерирует css с `[mol_page]`, `[mol_page_head]`, `[mol_list] > [mol_view]`, `[mol_link][mol_link_current="true"]`
(см. `mol/style/readme.md`: BEM block/element/nested class/child/attr/pseudo).
Плюсы: статическая типизация всех CSS-свойств (`mol/style/properties`), юниты (`$mol_style_unit.rem`),
функции (`$mol_style_func`), токены как типизированные record'ы (`$mol_style_prop`).

**Старый (ещё жив, 127 файлов, работает) — `x.view.css` + селекторы `[mol_xxx]`:**
образец `mol/button/button.view.css`:
```css
[mol_button] {
    border: none; font: inherit;
    border-radius: var(--mol_gap_round);
}
[mol_button]:focus { outline: none; z-index: var(--mol_layer_focus); }
```
Зависимости в этом формате ищутся по `--mol_xxx`/`[mol_xxx_yyy]` (`build.node.ts:1629`).
Для ui-kit: **новое писать в `.view.css.ts`**, `.view.css` считать легаси (не смешивать).

### 6. Плагины (plugins)

Механика `$mol_plugin` (`mol/plugin/plugin.ts`) — компонент **без своего DOM**, вешается на DOM
хозяина (`dom_node_external` берёт `host.dom_node()`). Подключается в view.tree:
```tree
plugins /$mol_plugin
    ^
    <= Nav $mol_nav
        keys_y <= nav_components /$mol_view
        current_y? <=> option_focused? null
        cycle? <=> nav_cycle? true
```
(реальный файл `mol/select/select.view.tree`; там же `^` наследует супер-`plugins`).
Типовые плагины: `$mol_nav` (стрелки/PgUp/PgDn/цикличность), `$mol_hotkey2` (`action *`,
`escape? <=> clear? null`, `ctrl_enter? <=> submit?`), `$mol_keyboard_state` (состояние клавиш),
`$mol_touch` (swipe/pan/zoom/drag: `swipe_left?`, `zoom?`), `$mol_meter` (размеры/zoom хоста),
`$mol_scroll` (скролл-стейт), `$mol_speech`, `$mol_drag/$mol_drop`.
Модификаторы поведения hover/focus пишутся не плагинами, а через `event *` (mouseover, focus...)
и `attr *` — например `$mol_pop_over` (`event/mouseenter? <=> event_show?`, `showed() = focused||hovered`).

### 7. Списки и условный рендеринг

- Несколько элементов: `sub /` + `<= Child ...` строки; реальные списки строятся мульти-свойствами:
  ```tree
  sub <= task_rows /
  Task_row* $mol_view
      sub /
          <= task_title* <= task_title_default \
  ```
  (`mol/view/readme.md`, `mol/list/list.view.tree`: `rows /$mol_view`, `item_height_min*`).
- Условный рендеринг — в поведении: показ/скрытие через возвращаемые массивы
  (`mol/pop/pop.view.ts`: `sub_visible() { return [ this.Anchor(), ... this.showed() ? [ this.Follower() ] : [] ] }`),
  либо `null` вместо компонента (`<= Logo null` в `mol/page/page.view.tree`,
  `<= Icon null` в `mol/check/check.view.tree`), либо `visible`-атрибуты (кэширование инстансов:
  `mol_card_status_type`, `mol_book_page_visible`).
- «Убрать» ветку целиком: поддерево с `-`.

--------------------------------------------------------------------------------
## (в) ТОКЕНЫ: тема, палитра, типографика, отступы, слои

Все токены задаются через `$mol_style_prop( prefix, keys )` (`mol/style/prop/prop.ts`) →
CSS-переменные `--prefix_key`, используемые в стилях как `$mol_theme.text`, `$mol_gap.block`.

### `$mol_theme` (`mol/theme/theme.ts`, `mol/theme/theme.css`) — цветовая архитектура
Токены: `back`, `hover`, `card`, `current`, `special`, `text`, `control`, `shade`, `line`,
`focus`, `field`, `image`, `spirit`, `hue`, `hue_spread` (+ вычисляемый `luma`).
Идея: **вся палитра — функция от `hue` + `hue_spread`** (240deg/90deg по умолчанию), поэтому новая
тема = задать `--mol_theme_hue`. Есть варианты HSL и `@supports (color: oklch(...))` → oklch.
- Тёмная (default `:root` / `[mol_theme="$mol_theme_dark"]`):
  `back: oklch(20% .03 hue)`, `card: oklch(30% .05 hue/.25)`, `field: oklch(15% 0 hue/.25)`,
  `hover: oklch(70% 0 hue/.1)`, `text: oklch(80% 0 hue)`, `shade: oklch(60%)`, `line: oklch(60%/.25)`,
  `focus: oklch(80% .2 hue+180deg)`, `control: oklch(70% .1 hue)`,
  `current: 70% .2 (hue - spread)`, `special: 70% .2 (hue + spread)`, `spirit: rgba(0,0,0,.75)`.
- Светлая (`[mol_theme="$mol_theme_light"]`): back 92%, card 99%/.5, field 100%/.5, text 20%,
  shade 60%, focus 40%, control/current/special 30%.
- `color-scheme: dark light`, `--mol_theme_image: invert(1) hue-rotate(180deg)` (инверсия картинок),
  поддержка темы через атрибут `mol_theme` (у любого вью: `$mol_view.attr(): { mol_theme: this.theme() }`).
- `$mol_theme_auto` (`mol/theme/auto`) — плагин: тема по `$mol_lights` (тёмная тема ОС).

### `$mol_gap` (`mol/gap/gap.ts`, `mol/gap/gap.css`) — отступы
`page: 3rem`, `block: .75rem`, `text: .5rem .75rem`, `emoji: .5rem`, `round: .25rem`,
`space: .25rem`, `blur: .5rem`. Используются и как padding, и как gap, и как border-radius (`round`).

### `$mol_layer` (`mol/layer/layer.ts`) — z-index слоёв
`hover: 1`, `focus: 2`, `speck: 3`, `float: 4`, `popup: 5`.

### Типографика — **токенов нет** (гэп для ui-kit!)
Фиксируется только в базовом сбросе `mol/view/view/view.css`:
`[mol_view_root] { font-family: system-ui, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
font-size: 1rem; line-height: 1.5rem; tab-size: 4 }`, `[mol_view] { unicode-bidi: plaintext }`.
Размеры заголовков — в `$mol_text` inline: `h1/h2: 1.5rem`, `h3/h4: 1.25rem`, `h5/h6: 1rem`
(`mol/text/text/-css/text.view.css.ts`), плюс `$mol_paragraph { line_height, letter_width, width_limit }`
для «книжной» вёрстки. `$mol_style` умеет все свойства `font-*`, `$mol_style_unit` (rem/em/px/...),
но **типографической шкалы/толщины/трекинга как токенов в $mol нет** — их придётся вводить в ui-kit
(рекомендуемый формат — свой `$mol_style_prop('eve_font', [...])` плюс `*.view.css.ts`).
Ещё артефакты типографики: `$mol_speck { font-size: .75rem }`, `$mol_view`-контролы наследуют `font: inherit`.

### Стилевой API (современный)
- `$mol_style_define( Class, Config )` → `$mol_style_attach` (генерит/вставляет `<style>`);
  `Config` типизируется `$mol_style_guard` (ключи = BEM-элементы из view.tree, nested объекты),
  работа с детьми `'>': { $mol_view: {...} }`, атрибутами `'@': { attr: { value: {...} } }`,
  псевдо `':focus'`, медиа `'@media'`.
- `$mol_style_prop` —	record из `var(--prefix_key)` (тема/гэп/слои).
- `$mol_style_unit` (`rem(4)`, `per(100)`), `$mol_style_func` (`hsla`, `blur`, `url`, `calc`, ...).

--------------------------------------------------------------------------------
## (г) ЧТО $mol ДАЁТ БЕСПЛАТНО ПО A11Y/ПОВЕДЕНИЮ (и что нет)

Есть:
- **Фокус как состояние**: `$mol_view.focused(next?)` → `$mol_view_selection`
  (`mol/view/selection/selection.web.ts`) — глобальный трекинг `focus`-событий (включая shadowRoot),
  реактивное свойство; многие компоненты реагируют на `focused()` (pop: `showed() = focused||hovered`).
- **2D клавиатурная навигация фокусом** — Alt+стрелки перепрыгивают на ближайший «интерактивный»
  элемент (`[role=button]`, `[role=checkbox]`, `input`, `button`, `a`) — базовый spatial-nav.
- **Базовые ARIA**: `$mol_button` ставит `role=button`, `tabindex` (и `-1` при disabled),
  Enter→click (`mol/button/button.view.tree`/`.view.ts`); `$mol_check` — `role=checkbox`,
  `aria-checked` (переопределяемый `aria_role`); disabled — нативный `disabled`-атрибут.
  В `view.tree` это `attr *` с биндами, а в `$mol_style` — селекторы по атрибутам.
- **Клавиатура в списках/селектах**: `$mol_nav` — up/down/left/right/PgUp/PgDn с `cycle?`,
  `current_x/current_y`, «roving focus» через `$mol_view.focused()` (см. `$mol_select.option_focused`,
  `mol/select/select.view.ts`); `$mol_hotkey2` (Escape/Enter/модификаторы: `ctrl_enter?`),
  `$mol_form` — Ctrl+Enter = submit, `$mol_number` — стрелки/PageUp/Down для изменения значения,
  `$mol_button` — Enter.
- **Попапы**: `$mol_pop` — auto-flip по краям viewport, 13 выравниваний, RTL (`$mol_locale.direction`),
  `popover=manual` (нативный Popover API) и `tabindex 0` на bubble; `$mol_pick` — Escape закрывает,
  «hide by unfocus». `--mol_layer_popup: 5` — контроль наложения.
- **Ленивая раскладка/производительность**: `$mol_list` режет всё, что за вьюпортом
  (`render_visible_only`, `minimal_height/width`), `$mol_window` (реактивный размер вьюпорта).
- **Ошибки/загрузка обработаны**: promise-блэкер/ожидание визуализируются автоматически
  (`[mol_view_error="Promise"]`), текст ошибок через `$mol_status`, `status` кнопки.

НЕТ (план ui-kit должен это дать):
- настоящего **focus trap** в модалках/попапах (модального `$mol_dialog` нет вообще);
- **roving tabindex** в терминах WAI-ARIA (делается через `$mol_nav` + `focused()`);
- ролей `listbox/option/menu/menuitem/dialog/tooltip`, `aria-expanded`, `aria-live`, индексов
  `aria-activedescendant`, связывания label↔input;
- `$mol_check` кликается мышью, но у `$mol_switch`/`$mol_select` навигация своя — сверять с
  WAI-ARIA APG (в `bog/eve` уже ссылаются на APG, см. `bog/eve/pagination/pagination.view.ts`).

--------------------------------------------------------------------------------
## (д) ВЫВОДЫ ДЛЯ ПЛАНА UI-KIT

1. База для ui-kit: `$mol_view` + `$mol_wire` + `$mol_style` + `$mol_theme/$mol_gap/$mol_layer`.
   Всё состояние — реактивные методы, переопределять — только через `namespace $.$$ extends $.$x`.
2. Писать новые компоненты строго на «новом»: view.tree (`<= Name`, `*`, `?`, `@`, `^`, `=>`) +
   `.view.ts` в `$.$$` + **`*.view.css.ts`** (`$mol_style_define`) + `demo/` (`$mol_example_small`,
   `tags`, `aspects`) + тесты (`$mol_test`).
3. Токены: переиспользовать `$mol_theme` (hue-архитектура), `$mol_gap`, `$mol_layer`;
   **завести типографические/размерные токены** (в mol их нет) вашим `$mol_style_prop('eve_font',...)`.
4. Дефолтная дельта a11y (chromium для ui-kit): focus trap для модалок, roving tabindex/`aria-*`
   ручки, `aria-expanded`, `listbox/option` для селекта — поверх `$mol_nav`.
5. `$mol_hotkey`/`$mol_atom2*`/`!id`-ключи/`.view.css` — легаси, в новый код не брать.
6. Существующий задел: `bog/eve` (в этой же рабочей копии) — уже дизайн-система поверх $mol
   (`eve_card`, `eve_radio`, `eve_badge`, `eve_surface`, `decisions/`, `TODO_COMPONENTS.md`,
   ссылки на OKLCH, daisyUI-генераторы тем, WAI-ARIA APG) — стоит опираться на неё, а не старc с нуля.
