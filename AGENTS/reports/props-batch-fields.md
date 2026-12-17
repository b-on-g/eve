# Отчёт: property-покрытие батча «fields & selects» (25 классов)

Задача: `$eve_testing_props_suite` на каждый класс батча + точечные сценарии, чтобы
негативный контроль `eve: every widget has property coverage` (`app/app.test.ts`) перечислял
только чужие/незакрытые классы. Все правки — только в папках модулей батча.

## Статус

- **25/25 классов батча зарегистрированы** в `$eve_testing_props_registry` (проверено прогоном
  реестра: `missing: NONE`).
- **Список негативного контроля**: из батча не осталось ни одного имени; на текущей сборке
  uncovered = только `$eve_identity_select` (чужой модуль `identity`).
- **Своя тестовая база зелёная**: после фиксов в прогоне (1882 теста) ни одного падения,
  связанного с классами батча. Оставшиеся 47 падений — чужих модулей (см. «Чужие блокеры»).
- Фиксы компонентов (реальные баги): `checkbox/group/group.view.ts` —
  `group_aria_label( next?: string )`; `radio/group/group.view.ts` — `group_name( next?: string )`.
  Оба были 0-арными `@$mol_mem` (тихий read-only контракт — тот же класс багов, что и `content()`).
  Дефолты сохранены (`'Options'`, `` `${this}.${this.value()}` ``).

## Класс → тестовый файл

| Класс | Файл | Suite и ключевые приёмы |
|---|---|---|
| `$eve_collection` | `collection/collection.test.ts` | props (keyed `option_*` → `handlers` + строковые `samples`), conformance; сценарии порядка реестра (были) |
| `$eve_composite` | `composite/composite.test.ts` | props (keyed + probe-хелперы `char_of`/`nearest_id`/`focus_option`/`typeahead_push` → `handlers` + `samples`; `nearest_id: []`), conformance role=listbox; roving-сценарии (были) |
| `$eve_dismissable` | `dismissable/dismissable.test.ts` | props (`modal`/`focus_return` samples); conformance + overlay-сценарии после регистрации suite (порядок = порядок прогона, стек уровней) |
| `$eve_focusable` | `focusable/focusable.test.ts` | props (`focus_trap: true`); conformance (были) |
| `$eve_input` | `input/input.test.ts` | props (value/length_max/type/label/descr/error/error_visible/required), conformance (были) |
| `$eve_input_textarea` | `input/textarea/textarea.test.ts` | props (value/length_max/clearable/label/descr/error/error_visible/required), conformance (были) |
| `$eve_openable` | `openable/openable.test.ts` | props (`showed: true`), conformance (были) |
| `$eve_popper` | `popper/popper.test.ts` | props (placement/gutter/shift/flip/same_width + теневые `level_open`/`level_close`), после сценариев ради стека (были) |
| `$eve_presence` | `presence/presence.test.ts` | props (`showed: true`, `animated: false`), conformance (были) |
| `$eve_field` | `field/field.test.ts` | props (label/descr/error/error_visible/required/disabled), conformance (были) + сценарии label/body |
| `$eve_field_body` | `field/field.test.ts` | props (colors/variant/size) |
| `$eve_field_contract`, `$eve_field_descr`, `$eve_field_error`, `$eve_field_label` | `field/field.test.ts` | props по умолчанию (реального контракта нет — только surface-слоты; `inventory is exact` проходит) |
| `$eve_checkbox_group` | `checkbox/group/group.test.ts` | props (keyed `option_*` → handlers+samples; `group_aria_label`/`selected`/`options`), conformance (role=group, aria-label), сценарии реестра/клика/disabled/mixed |
| `$eve_checkbox_group_labelled` | `checkbox/group/labelled/labelled.test.ts` | props (label shadow через тест-класс), сценарии: делегирование клика в `option_click`, зеркало каналов, отмена клика при disabled. **Без** `$eve_testing_toggle`: строка группы сознательно не переключает себя (`click_toggle? false`) |
| `$eve_checkbox_labelled` | `checkbox/labelled/labelled.test.ts` | props, `$eve_testing_toggle` (click_toggle=true), сценарии label/checked |
| `$eve_radio` | `radio/radio.test.ts` | props (`name`/`value` — константы view.tree, шедовятся через `samples`), conformance (role=radio), сценарии: выбор кликом, «не снимается», disabled, `variant()`, name/value → native input |
| `$eve_radio_group` | `radio/group/group.test.ts` | props (keyed → handlers+samples), conformance (role=radiogroup), сценарии реестра/одиночного выбора/`group_name` |
| `$eve_radio_labelled` | `radio/labelled/labelled.test.ts` | props, сценарии: `for` ↔ `radio_id`, label-shadow, зеркало checked/disabled |
| `$eve_switch` | `switch/switch.test.ts` | props (checked/disabled/colors/variant/size), `$eve_testing_toggle`, сценарий поведения |
| `$eve_switch_labelled` | `switch/labelled/labelled.test.ts` | props, `$eve_testing_toggle` (через `Switch().event_click`), smoke-сценарий |
| `$eve_input_logical_switch` | `input/logical/switch/switch.test.ts` | props, conformance (role=switch), `$eve_testing_toggle`, сценарии клика/disabled/стилей |
| `$eve_input_logical_switch_labelled` | `input/logical/switch/labelled/labelled.test.ts` | props, `$eve_testing_toggle`, сценарии root=label и зеркала каналов |

## Приёмы (короткий словарь)

- **read-only константы view.tree** (`name`, `value`, `label`, `switch_direction` и т.п.) —
  шедовятся через `samples` (`$eve_testing_make( klass, $, { name: sample } )`); писать их
  бессмысленно, дженерик это знает.
- **`$mol_mem_key` слоты (`option_*( id )`, `option_key`)** — при голом канал-чтении с падением
  (`$mol_wire_atom.plex`: `key_str.replace` на undefined-ключе) принудительно вводятся в
  `handlers` и получают строковый probe-key через `samples` (`'a'`/`'probe'`; `nearest_id: []`).
  Без этого suite классифицирует их как `channel` (arity > 0) и 0-ключевой прогон падает.
- **`$eve_testing_toggle` берётся только там, где клик реально переключает** себя (checkbox,
  switch). Клик в строке группы делегируется наверх (`click_toggle? false`) — для неё
  `$eve_testing_toggle` заменён сценарием делегирования.

## Обнаруженные баги компонентов (исправлены)

1. **`$eve_checkbox_group.group_aria_label`** — `@$mol_mem group_aria_label()` возвращал
   константу `'Options'`: свойство выглядит каналом данных (`aria-label <= group_aria_label`),
   но запись молча терялась (0-арность `$mol_mem`). Демо выставляет его (`group_aria_label \Team` в
   demo-страницах). Исправлено на `group_aria_label( next?: string )` — атрибут следует за
   данными формы.
2. **`$eve_radio_group.group_name`** — та же форма бага: `@$мол_mem group_name()` с производной
   `${this}.${this.value()}` вместо данных; `name` радиогруппы — легитимный публичный проп
   (нативное имя группы). Исправлено на `group_name( next?: string )` с сохранением дефолта.
   Отдельно (не трогал, поведение не менял): дефолт зависит от `value()` — смена выбора меняет
   `name` всех радио группы; выглядит семантически сомнительно, стоит обсудить позже.

## Что выявили новые suite-прогоны про общий API (для AGENTS/testing)

1. **`testing/props.ts`, `skip`-проверка `skip[ name ] !== undefined`** делает lookup по
   прототипу: имена из `Object.prototype` (`__proto__`, `hasOwnProperty`, `valueOf` … —
   10 штук попадают в ЛЮБУЮ инвентарную сессию) молча «скипаются» без списков. Рекомендация:
   фильтровать их явно в `$eve_testing_props` (или проверять `Object.hasOwn`), иначе
   контракт «всё перечислено в skip» не выполняется буквально.
2. **`Виды ключевых слотів`**: классификация `kind_of` по `fn.length` помечает любые
   `option_*( id )` как `channel`; `$mol_mem_key` падает на чтении с undefined-ключом
   (`$mol_wire_atom.plex`). Сейчас это палит по чужим suite (список ниже).
  Возможные
   защіты: читать `fn.length > 0` только для индексных методов, либо включать keyed-слоты в
   `handlers` автоматически (`/(^|_)(option|item)_/` + `fn.length === 1`).
3. **`$mol_test_run` умирает на первом синхронном throw**, агрегируя лишь асинхронные
   падения. Официальная команда `node eve/app/-/node.test.js` из-за чужого падения обрывается
   до конца (см. ниже), маскируя результаты последующих тестов. Рекомендация: `try/catch`
   вокруг каждого прогона (см. рабочий раннер снизу) либо гарантированно асинхронное
   `$mol_fail`.
4. **Имена тестов не уникальны** (`'toggle: switches on and off'`, `'conformance: expected root
   attributes'` совпадают у многих классов) — падение идентифицируется только доп. прогоном
   изолированно. Рекомендация: префиксовать имена классом или печатать класс в сообщении.
5. **`$eve_testing_make`/conformance не следят за identity**: в node тест-рендеры падали
   «Идентика сессии не выбрана» — за параллельной веткой `$eve_identity_default( $eve_identity_mol )`
   (уже влит); тестовый раннер ещё некоторое время держал ручной `$eve_identity_ensure`-workaround.

## Чужие блокеры (не трогал, вне батча)

- Падающий **`selection/single/single.test.ts`** (и аналоги `multiple`, `tab_group`, `segmented`,
  `avatar_group`/`avatar`): их `$eve_testing_props_suite` не вводит keyed `option_*` в `handlers` —
  падает `key_str.replace` (см. п.2). Один из них (`props: $eve_selection_single: option_activatable`)
  **обрывает официальный** `node eve/app/-/node.test.js` на середине прогона.
  Рабочий обход (проверено на всех ветках): неабортичный runner в `/private/var/folders/t1/_sty2rbn6mld5tk023km6xk40000gp/T/opencode/runall.js`
  (`for (const test of $.$mol_test_all)` с `try/catch` вокруг каждого прогона).
- `conformance: expected root attributes` (FAIL) — принадлежит **`$eve_avatar`** (чужой).
- `theme_select: lists auto plus palette presets`, `alert: icon follows alert color`,
  `segmented_option: selected mirrors into tab semantics`, `props: $eve_card: inventory is exact`,
  `props: $eve_menu_link: selected (channel)` — чужие (все падения в прогоне, кроме гейта, так или
  иначе плотно пересекаются с тем же `option_*(id)`-классом).
- **`$eve_identity_select`** — единственный класс, остающийся в гейт-списке uncovered (модуль identity).

## Верификация

```sh
cd /Users/zalesskiy.oleg/orca/workspaces/mam && npx mam eve/app
node eve/app/-/node.test.js            # официальный — сейчас обрывается на чужом $eve_selection_single (не мой батч)
node /private/var/folders/t1/_sty2rbn6mld5tk023km6xk40000gp/T/opencode/runall.js   # полный прогон всех 1882 тестов
```

Гейт-список (после фиксов): `uncovered = [ $eve_identity_select ]` — все 25 классов батча вне списка.
