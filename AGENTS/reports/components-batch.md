# Батч-отчёт: базовый набор, этап 1

Инвентарь и разбивка на батчи — [components-inventory.md](components-inventory.md).
Этап 1 закрывает **общий слой групп**, **батч A (Inputs: Logical)** и **батч E
(identity UX)**. Листовые компоненты (батчи B/C/D) не тронуты — они уходят
параллельным агентам, для них ниже — грабли и каноны этого прохода.

## Гейт

```
cd /Users/zalesskiy.oleg/orca/workspaces/mam
npx mam eve/app            # без Audit fail для eve/app
node eve/app/-/node.test.js  # All tests passed, count 1898 → 2089
```

Витрина проверена глазами: http://localhost:9080/eve/app/-/index.html —
сайдбар с группами каталога, Tabs/Segmented, живой сценарий переключения
идентики (см. ниже).

## Общий слой (сдан отдельным коммитом `7e53bea`)

- `$eve_selection_single` переведён на ядро `$eve_composite`: одна таб-остановка
  на группу (roving tabindex `option_tab_index*`), стрелки/Home/End/PageUp/Down
  и typeahead достаются **всем** группам сразу. Клик — `option_click*?event`
  (только по событию); «выбор следует за фокусом» — общей опцией `focus_select?`.
- `$eve_radio_group` клавиатуру composite гасит (`keydown? null`): нативные
  radio-инпуты сами ходят стрелками, иначе двойной шаг.
- Ключевые идиомы: объявление каналов через `prop? \value`, производных слотов —
  отдельной строкой `slot \` (реализация в `$$`), место фокуса/типизации через
  `option_dom_id`, минимум `$mol_state_arg`/фокусных зависимостей (канон §5–§6).

## Батч A — Inputs: Logical (коммит `7e53bea`)

- **Tabs по WAI-ARIA APG**: `role=tablist`/`role=tab`, ручная активация — дефолт
  (`focus_select?` опцией), связка tab↔panel: у язычков `aria-controls`
  (`option_controls*$`), новая панель `$eve_tab_panel` (`role=tabpanel`,
  `tabindex=0`, `aria-labelledby`), `$eve_tab_container` собирает связку в обе
  стороны (пустая связь не выкладывается атрибутом).
- **Segmented** — семантика antd: `role=radiogroup`/`role=radio`, стрелки двигают
  И выбирают (APG radio), roving tabindex; `aria-selected` у `role=radio` убран.
- **Группировка каталога витрины** (оба TODO-пункта про delimiter): патч
  `$eve_app_page_sb_catalog` + `$eve_app_page_sb_menu_group` (роль caption,
  неакцентный мелкий заголовок) по `spread_group*` из
  `app/page/components/`; при активном поиске заголовки прячутся.

## Батч E — identity UX (коммит `ad227d6`)

Дырка закрыта: клик по опции `identity/select` в **закреплённой сессии** больше
не валит рендер `$eve_identity_failure`-сообщением. Опция даёт явное действие
**«Переключить на \<бренд\> →»** (`$eve_button` хвостом списка, `switch_name?`),
действие ведёт навигацией на адрес новой сессии строго через
`$mol_state_arg.link({ identity: name })` (запись URL аргументами отложенная —
не `value()`+reload). Строгость сессии сохранена: `ensure` fail-fast,
программный `value()` чужой идентики падает. Манифест-safe `switch_label`:
шаблон `switch_text` с `{brand}` (ru/uk в `*.locale=*.json`), при
непереведённом ключе мол-локаль возвращает сам ключ — подписью становится имя
бренда. Глами в живой витрине: клик «Wildberries» в сессии «$mol classic» →
кнопка «Переключить на Wildberries →» → `#!page=1/identity=wildberries` →
новая сессия Wildberries без падений. Тесты переписаны (5 сценариев + props_suite
со `skip` реальной навигации).

## Грабли прохода (шпаргалка батчам B/C/D)

1. **Имя модуля = путь из однословных сегментов**: `$eve_app_page_sb_menu_group`
   резолвится в `eve/app/page/sb/menu/group`; папка `menu_group` одним сегментом
   дала класса в бандле («is not a constructor» в сайдбаре витрины). Норма —
   `app/page/sb/menu/group`, как `tab/group`, `menu/link`.
2. **Слоты, используемые в `*.view.tree`, обязаны быть объявлены в tree**
   (`switch_label \` и т.п.): иначе сгенерированный `*.view.tree.d.ts` даёт
   TS2339 («Property does not exist»). Реализация — в `$$` под тем же именем,
   **без `override`** (образец `hint_safe`): `override` даёт TS4113, если базовый
   видимый класс слот не декларирует (как `focus_option` из ядра composite).
3. **TS2417 в `mam.ts` («static side 'typeof $$' incorrectly extends…») —
   каскад** от сломанных d.ts. Чинить первопричину, он уходит вместе с ней.
4. **`$eve_testing_props_suite` инвентаризует только имя над `$mol_*` machinery**:
   наследованные слоты (`$mol_select.event_select`, `value`, `option_label`)
   фильтруются — класть их в `handlers`/`samples` нельзя, «inventory is exact»
   падает. Добавленные слоты — всё, что выше `$mol_*`; скипать можно только их
   (`switch_navigate` — реальная навигация документа, гоняется моком через
   `$eve_testing_make`).
5. **Мол-локаль без перевода возвращает сам ключ** («Not translated to …» — это
   не рендер-ошибка). Шаблоны с `{brand}` — с manifest-safe фолбэком; тесты,
   завязанные на текст, детерминировать shadowing-ом слота (текстовый sample) и
   `$eve_testing_state_arg_safe` для `link()/value()`.
6. **`npx mam eve/app` при TS-ошибках печатает результат ПРЕДЫДУЩЕГО бандла** —
   зелёным считать прогон только после чистого аудита.
7. **Канон view.tree**: дефолт наследуемого курсора — `prop? \value` (форма
   `prop \value` замораживает канал), дикты без `^` заменяют родительский dict,
   `attr *` — `^` первой строкой.

## Вне этого прохода (параллельные агенты)

- **Батч B** — Select/Multiselect (ядро `$eve_selection_single` + `$eve_composite`,
  поле/поппер), InputText/InputNumber/InputDate (`$eve_input`, `$eve_field`).
- **Батч C** — dialog/popover/tooltip/toast на `$eve_dismissable`/`$eve_popper`/
  `$eve_presence`/`$eve_openable`.
- **Батч D** — breadcrumb и book-подобная навигация (`$eve_menu_link` уже есть).

Требования и DoD на каждый — в [components-inventory.md](components-inventory.md)
и PLAN.md §8; готовый общий слой и грабли выше применимы к ним как есть.

## Коммиты

- `f818bb2` — инвентарь базового набора.
- `7e53bea` — общий слой `$eve_selection_single`→`$eve_composite`; батч A.
- `ad227d6` — батч E: явное действие «Переключить на \<бренд\> →».
