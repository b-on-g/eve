# `$eve_composite` — roving tabindex, одна таб-остановка на виджет

Ядро слоя 1 (PLAN §4): аналог **Ariakit Composite** = **Reka `RovingFocus` + `useTypeahead`**.
Основа для `tab`, `menu`, `toolbar`, `select`, `list`, `radio_group`, `pagination`-навигации.

## Почему ядро на каналах, а не `$mol_nav`

`$mol_nav` (`mam/mol/nav`) — плагин «стрелки + `cycle`»: он знает `keys_x`/`keys_y`,
индексную математику и четыре события-стрелки. Composite-контракт шире: пропуск
disabled, Home/End, PageUp/PageDown, typeahead, 2D через `row_id`, `virtual_focus`,
«выбор следует за фокусом». Расширение `$mol_nav` потребовало бы переписать все его
методы (математика индексов без фильтра disabled не переиспользуется), поэтому ядро
написано независимо «на каналах», но **наследует `$eve_collection`** и повторяет
конвенции `$mol_nav` (`cycle?`, `$mol_keyboard_code`, `keydown? <=> event_key?`).
Простые случаи по-прежнему закрываются штатным `$mol_nav`-плагином.

`$eve_composite` — view-класс (база виджета), а не плагин: roving tabindex требует
прокидывать атрибуты в **каждый** айтем (`option_tab_index*` → `tabindex`), а это
делается биндингами view.tree подконтрольных `Option*`. Плагин не имеет доступа к
фабрикам айтемов, а класс имеет — и отдаёт готовые `option_tab_index*`/`option_active*`
мульти-свойства прямо в дерево.

## Контракт

| Канал / метод | Умолчание | Смысл |
| --- | --- | --- |
| `active_id?` | авто: первый навигируемый | активный айтем — единственная таб-остановка |
| `option_tab_index*` | `0` у активного, `-1` у прочих | roving tabindex (биндится в айтем) |
| `option_active*` | `true` у активного | хук стилизации `data-active-item` |
| `virtual_focus?` | `false` | `aria-activedescendant`-режим: фокус остаётся на контейнере (`tabindex=0` у него, `-1` у айтемов) |
| `activedescendant` | вычисляется | значение `aria-activedescendant` (DOM id активного айтема) |
| `focus_select?` | `false` | «выбор следует за фокусом»: движение шлёт `option_select*?event` |
| `orientation?` | `vertical` | какие стрелки работают; `both` — 2D-режим |
| `cycle?` | `false` | замкнутый обход |
| `page_size?` | `10` | шаг PageUp/PageDown |
| `typeahead_delay?` | `500` мс | окно набора буфера поиска |

Клавиатура (Арикит/APG): `↓/↑` — следующий/предыдущий (`horizontal` — `→/←`),
`Home/End` — первый/последний навигируемый, `PageUp/PageDown` — на `page_size?`,
печатные символы — typeahead по `option_typeahead*` (буфер с окном `typeahead_delay?`,
повтор одной буквы циклически идёт по совпадениям). Ивент-канал `event_key?` через
`keydown` — по конвенции `$mol_nav`; обработанный клавишный ивент `preventDefault`-ится,
чужой (уже обработанный) — не трогается.

## Две формы disabled

`option_disabled*` (нативная форма) **пропускается стрелками/Home/End/typeahead**;
`option_aria_disabled*` — **остаётся** в навигации (фокус доступен), но не активируется
(`option_activatable` → `false`, `focus_select` его не выбирает). Стилизация —
по `[aria-disabled="true"]`, в паре с `:disabled` (decisions/ariakit §5).

## 2D (`row_id`)

`option_row*` объединяет айтемы в строки. При `orientation? \both` (и наличии строк)
`←/→` ходят внутри строки, `↑/↓` — между строками с сохранением колонки
(`nearest_id`), пропуская disabled и уважая `cycle?`. Без строк `both` работает как 1D.

## Роли

`role=listbox` стоит у контейнера, `role=option` — у айтемов (биндинг в виджете):
роль выставляется, потому что навигация **реально реализована** («правило
`menubar`/`menu`», PLAN §4). Toolbar-подобные виджеты переопределяют `aria_role?`.

## Тонкие места

* **Активный ≠ выбранный.** `active_id?` — про фокус, выбор живёт в `$eve_selection_*`
  (у Tab selectedId ≠ activeId по Ariakit); связка — через `focus_select?` +
  `option_select*?event` (событийный канал с отменой по конвенции eve).
* **`setActiveId` против `move`.** Прямая запись `active_id?` не двигает фокус и не
  выбирает — как `setActiveId` у Ariakit; навигация идёт через `move()` (каналы
  `event_key?` → `move`), который ровно один раз шлёт `option_select*?event`.
* **Typeahead без таймеров.** Буфер + отметка времени (`Date.now()`) вместо
  `$mol_after_timeout`: сброс буфера лениво проверяется при следующем символе —
  детерминируемо в тестах, без фоновых таймеров в node.
* **`focus_option`** — точка расширения: дефолт ищет узел по `option_dom_id*`
  (виджеты биндят `id <= option_dom_id*` на айтемы); виртуальный фокус её не вызывает.

## Тесты

`composite.test.ts` — conformance + категорийный suite `$eve_testing_collection`
(`testing/collection.ts`: Home/End/typeahead/пропуск disabled/порядок DOM/`active_id`)
+ сценарии: roving tabindex, virtual focus/`aria-activedescendant`, `aria-disabled`
остаётся, `focus_select`, PageUp/PageDown, `cycle`, typeahead-буфер, ориентации,
2D-строки, `preventDefault`. Волне 2 остаётся миграция `tab`/`segmented`/меню на это ядро.
