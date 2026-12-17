# `$eve_collection` — реестр айтемов с ключами и DOM-порядком

Ядро слоя 1 (PLAN §4): аналог **Ariakit Collection** и **Reka `Collection`/`RegisterItem`**.
Основа любого списка: `menu`, `select`, `list`, `tab`, `checkbox_group`, `table`.

## Почему

Ariakit делит жизнь спискового виджета на два слоя: *реестр* (Collection — что есть айтемы,
их порядок по DOM и ключи) и *навигацию* (Composite — roving tabindex). Реестр нужен сам по
себе: сортировка/фильтры работают по данным, а порядок обхода — по DOM (`renderedItems`).
В `$mol` это выражается самым каноничным инструментом набора — **мульти-свойствами view.tree**
(`option_ids`, `option_key*`, `option_disabled*`, ...), как уже сделано в
`selection/multiple/multiple.view.tree` и `checkbox/group/group.view.tree`.

## Контракт

| Канал / метод | Смысл |
| --- | --- |
| `option_ids` | ключи айтемов **в DOM-порядке** (порядок рендера = порядок обхода) |
| `option_key*` | публичный ключ айтема (дефолт — его `id`) |
| `option_disabled*` | «жёсткий» disabled: **пропускается навигацией** |
| `option_aria_disabled*` | форма `aria-disabled`: **остаётся** в навигации, но не активируется |
| `option_typeahead*` | текст для typeahead (дефолт — `option_key`) |
| `option_row*` | ключ строки для 2D-навигации (`row_id` у Ariakit) |
| `option_dom_id*` | DOM id айтема — для `aria-activedescendant` и поиска узла фокуса |
| `option_index*` / `option_at*` / `option_first` / `option_last` | смещающиеся по DOM-порядку |
| `option_navigable` / `option_activatable` | свёртки двух форм disabled |

**Две формы disabled** (decisions/ariakit §5) разведены по двум каналам, а не по флагу
`accessible_when_disabled`: `disabled` — нативная форма (дешёвые контролы, пропускаются
стрелками), `aria-disabled` — доступная форма (остаётся в порядке навигации, активация
заблокирована). Стилизация по `[aria-disabled="true"]` обязана совпадать с `:disabled`.

## Как связано с `selection/`

`$eve_selection_single` и `$eve_selection_multiple` **наследуют** `$eve_collection`
(`$eve_selection_single $eve_collection`): реестр — нижний слой, выбор значения — верхний
(`option_value*`/`option_label*`/`option_selected*`/`option_click*?event` остались нетронутыми).
Выбрано наследование, а не адаптер, потому что:

* в `$mol` одно наследование, и цепочка `surface → collection → selection` повторяет слоение
  Ariakit (`Collection → Composite → Selection`) без промежуточных объектов-делегатов;
* существующие каналы `option_*` совпадают по имени и сигнатуре, добавляются только новые —
  `checkbox/group`, `segmented`, `tab/group` и их тесты продолжают работать без правок;
* `option_typeahead` у селектов переопределён на `option_label` (однострочное дополнение
  в `selection/*/….view.ts`).

Волну 2 (по PLAN §4 «свести selection с composite») `$eve_selection_*` получают roving-навигацию
через `$eve_composite` — это отдельный шаг, реестр к нему уже готов.

## Почему не просто массив `option_ids()`

Массив даёт порядок, но не даёт: (1) различия форм disabled, (2) текста typeahead,
(3) 2D-строк, (4) ключей, отличных от DOM-id, (5) стабильных переиспользуемых правил
«что считается айтемом». Всё это — мульти-свойства с дефолтами, которые виджет переопределяет
ровно настолько, насколько нужно (канон «поведение как конфигурация»).

## Тесты

`collection.test.ts` — conformance + сценарии: сохранение DOM-порядка, дефолт ключа,
две формы disabled, typeahead-текст, производность DOM-id, интеграция «selection принимает
реестр». Категорийные сценарии навигации (Home/End/typeahead/пропуск disabled/`active_id`)
живут в `$eve_testing_collection` (`testing/collection.ts`) поверх `$eve_composite`.
