# Props-батч «презентационные виджеты»: покрытие свойств

Статус: **готово**. 22/22 классов батча зарегистрированы в `$eve_testing_props_registry`,
прогон зелёный (`All tests passed`, 1898 тестов), гейт `eve: every widget has property coverage`
не видит ни одного класса батча. **Пропусков (`skip`) нет ни одного.**

## Методика

- `$eve_testing_props_suite( klass, … )` — по одному автотесту на каждое свойство из авто-инвентаря
  (render + round-trip), плюс «inventory is exact» против молчаливых сжатий контракта.
- По 2–3 смысловых сценария на виджет поверх суита (семантика выбора, aria-связки, клэмпы).
- `$eve_testing_conformance` подключён там, где он даёт бесплатные контракт-тесты
  (page, surface, flex, empty, alert, avatar).
- Стиль файлов повторяет шаблоны `button/checkbox/text/link.test.ts` (`namespace $`, табы, `$mol_test`).

## Виджеты

| класс | тест-файл | суит: нестандартное | семантика (сценарии) |
| --- | --- | --- | --- |
| `$eve_page` | `eve/page/page.test.ts` | инвентарь пуст (всё `$mol_page`-механика) — только `inventory is exact` | title → `h1`; body ниже head |
| `$eve_surface` | `eve/surface/surface.test.ts` | samples: colors, variant, interactive, size, state | каналы палитры → `eve_surface_*`-атрибуты; дефолты |
| `$eve_flex` | `eve/flex/flex.test.ts` | samples: direction, justify_content, align_items, wrap, gap, colors, variant | layout-каналы → `eve_flex_*`-атрибуты; `gap` → style |
| `$eve_empty` | `eve/empty/empty.test.ts` | samples: description, action, direction, align_items, justify_content, gap, colors, variant | `role=region` + `aria-label` от title; description/action рендерятся |
| `$eve_alert` | `eve/alert/alert.test.ts` | samples: message, description, colors, variant, enabled, direction, align_items, justify_content, gap | `close()` выключает; `eve_alert_with_description` только при описании; иконка следует цвету |
| `$eve_avatar` | `eve/avatar/avatar.test.ts` | samples: name, uri, colors, variant, initials, size | инициалы из имени; `?` для пустого; `role=img`/`aria-label` только без картинки |
| `$eve_avatar_group` | `eve/avatar/group/group.test.ts` | handlers+probe: `avatar_name`, `avatar_uri`; samples: avatars, group_aria_label, gap | id-пространство и `Avatars()` из словаря |
| `$eve_button_inline` | `eve/button/inline/inline.test.ts` | samples: label, colors, variant, size, enabled, interactive, status | компактный ghost-пресет |
| `$eve_card` | `eve/card/card.test.ts` | samples: content, direction, colors | title + content в DOM |
| `$eve_chip` | `eve/chip/chip.test.ts` | samples: label, remove_hint, colors, variant, size | label в рендере |
| `$eve_menu_link` | `eve/menu/link/link.test.ts` | суит на тест-обёртке (см. ниже); samples: colors, size, selected | `eve_*`-атрибуты на реальном классе с `$eve_testing_state_arg_safe` |
| `$eve_pagination` | `eve/pagination/pagination.test.ts` | samples: pagination_label, page, page_count, page_click ('2'), prev_label, next_label | клэмп страницы 1..page_count; prev/next клики с границами |
| `$eve_slider` | `eve/slider/slider.test.ts` | samples: label, min, max, step, value, direction, gap | value клэмпится min..max; `min`/`max`/`step` на input |
| `$eve_tab` | `eve/tab/tab.test.ts` | samples: label, selected, tab_colors | aria-checked/aria-selected/eve_selected ← selected |
| `$eve_tab_container` | `eve/tab/container/container.test.ts` | handlers+probe: `spread_title`, `option_selected`, `option_click`; samples: value | content следует каналу value, `spread_ids` из слота `spreads *` |
| `$eve_tab_group` | `eve/tab/group/group.test.ts` | handlers+probe: все keyed `option_*` (+`option_click`, `option_key`); samples: value, options | клик по опции выбирает таб |
| `$eve_segmented` | `eve/segmented/segmented.test.ts` | как tab_group + sample: plate_border_radius | клик по сегменту выбирает |
| `$eve_segmented_option` | `eve/segmented/option/option.test.ts` | samples: label, selected | `role=tab`, aria/eve_selected ← selected (после фикса бага) |
| `$eve_selection_single` | `eve/selection/single/single.test.ts` | handlers+probe: все keyed `option_*`; samples: value, options | клик выбирает ровно одну опцию; клик без события игнорируется |
| `$eve_selection_multiple` | `eve/selection/multiple/multiple.test.ts` | handlers+probe: keyed `option_*` + `option_indeterminate`; samples: selected, options | переключение нескольких; disabled-опции пропускаются (оба существующих теста сохранены) |
| `$eve_theme_auto` | `eve/theme/auto/auto.test.ts` | суит на тест-обёртке (см. ниже) | preset → имя темы палитры; без preset — тема следует `$mol_lights` |
| `$eve_theme_select` | `eve/theme/select/select.test.ts` | инвентарь пуст | options = `auto` + темы идентики; label из палитры |

### Ключевые слоты — общий паттерн

`option_*( id )` / `avatar_*( id )` / `spread_title( id )` — `$mol_mem_key`-слоты: без ключа не читаются
(plex падает на `key_str.replace`), а запись через один аргумент — это GET. Поэтому в суите они
гоняются как диспетчеры с probe-ключом (`handlers` + `samples: { имя: 'probe' }`) — паттерн взят из
`eve/collection/collection.test.ts`; настоящая семантика проверяется сценариями с реальными ключами.

### Тестовые обёртки (не `skip`, класс не менялся)

- `$eve_menu_link`: в голом node `$mol_state_arg.href()` даёт пустую базу и `new URL( uri, '' )`
  бросает `Invalid URL` — рендер молча деградирует (часть атрибутов пропадает). Суиту передаётся
  тест-обёртка с `uri_native()` резолвящей базу `http://localhost/`; сам виджет тестируется как есть,
  с `$eve_testing_state_arg_safe`.
- `$eve_theme_auto`: это `$mol_plugin` — узел берётся у владельца, а владельца у теста нет
  (`dom_node_external` → `.host` undefined). Суиту передаётся обёртка с собственным элементом.

## Исправленные реальные баги

1. **`eve/segmented/option/option.view.ts` — значимый a11y-баг**: слот `aria_checked`
   (константа `\false` из `option.view.tree`) перекрывал связь с `selected`: выбранный сегмент
   навсегда репортил `aria-checked="false"` / `aria-selected="false"` (при этом `eve_selected`
   обновлялся). Исправлено `aria_checked() { return String( this.selected() ) }` — ровно как в
   `$eve_tab`. Замечено падением сценария `segmented_option: selected mirrors into tab semantics`.

Кроме того исправлена ошибка синтаксиса-дефолтов в сборке `eve/segmented/segmented.view.tree`
(параллельная правка на момент батча держала билд красным: `Need an equal default values`,
plus free-`id` в `Segment*` под плоским списком) — текущий вид дерева валиден и собирается.

## Заметки для общего testing-API (не правил)

1. **Хрупкий lookup skip-списка**: `if( skip[ prop.name ] !== undefined )` в
   `eve/testing/props.ts` попадает на унаследованные свойства `Object.prototype`
   (`valueOf`, `__defineGetter__`, `hasOwnProperty`, …) — они «случайно скипаются» и не регистрируют
   тестов. Случайно это даёт чистый инвентарь, но любой `skip`-ключ из `Object.prototype` не
   проверяется, а при переходе на словарь без прототипа хлам вдруг начнёт падать тестами.
   Лечится `Object.hasOwn( skip, prop.name )` + явная фильтрация `Object.prototype` из инвентаря.
2. **Ключевые каналы и `$eve_testing_channel`**: хелпер передаёт ровно один аргумент — для
   `$mol_mem_key`-методов это GET, запись невозможно. Нужен либо отдельный «keyed channel»-хелпер
   `( id, value )`, либо автоклассификация keyed-методов в инвентаре (сейчас они лежат в `channel`
   и падают без ключа). Для слот-каналов `key*` (с `id` из ключевого пространства) — то же самое.
3. **`$mol_plugin` и рендер без владельца**: `$eve_testing_dom` падает для плагинов; пригодился бы
   harness-хелпер (аналог `$eve_testing_state_arg_safe`), который даёт плагину хост-узел.
4. **$$ и $-типы**: API, живущее только на `$$`-слое (`spread_ids`, `initials`, API пагинации),
   отсутствует в сгенерированном `$`-d.ts, хотя инвентарь его видит. Тесты кастуют тип; лучше бы
   генератор d.ts отдавал производные из key-пространств (`spread_ids`) стабильно.

## Попутные наблюдения (вне зоны ответственности батча)

- Кодген keyed-фабрик под плоским списком генерит мёртвый код с свободным `id`
  (`Options(){ return [ this.Option( id ) ] }` в `tab/group`, аналогично `Avatars`, `segments`):
  спасается обязательным override в `.view.ts`. Тот же баг реально падает в
  `eve/app/page/components/text/text.view.tree` (`Style_row*`) на демо-развороте `text=samples` —
  `ReferenceError: id is not defined`; правка не делалась (вне батча).

## Верификация

```
cd /Users/zalesskiy.oleg/orca/workspaces/mam
npx mam eve/app            # сборка + аудит типов зелёные
node eve/app/-/node.test.js
  → message  All tests passed
  → count    1898
```

- `$eve_testing_props_registry`: 52 класса, все 22 имени батча присутствуют (проверено пробой
  по списку — missing: `[]`).
- Падающих тестов нет; шум прогона — ожидаемые `Error: hint boom`, `Not translated…`,
  `Syntax … deprecated`.
