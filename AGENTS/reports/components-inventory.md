# Инвентарь: что есть и чего не хватает (базовый набор Eve)

Дата: 2026-12-17. Источники: [TODO.md](../../TODO.md),
[TODO_COMPONENTS.md](../../TODO_COMPONENTS.md), [PLAN.md](../../PLAN.md) §5–§6
против фактических модулей в корне репо. Метод: каталоги репо = модули
(`eve/<name>` ↔ `$eve_<name>`), сверка с чек-листом паритета Ant Design.

## Уже реализовано (по слоям PLAN §5)

| Слой | Модули (FQN) | Статус |
| --- | --- | --- |
| Токены/тема | `palette/`, `theme/` (+`auto`, `select`), `identity/` (контракт + паки mol/geist/wb, `select`) | есть |
| Примитивы | `surface/`, `text/`, `flex/`, `page/`, `vis`-нет, `divider`-нет | частично |
| Кнопки | `button/` (+`inline`), `chip/` (Tag) | есть |
| Ядра (PLAN §4) | `openable/`, `presence/`, `dismissable/` (+`stack`), `popper/`, `focusable/`, `composite/`, `collection/`, `field/`, `selection/single|multiple` | есть |
| Inputs: Logical | `checkbox/` (+group +labelled), `radio/` (+group +labelled), `switch/` (+labelled), `input/logical/switch`, `tab/` (+group, container), `segmented/` (+option) | **табы/сегменты — без клавиатуры (composite) и панелей** |
| Inputs: Field | `field/` (контракт), `input/` (=InputText), `input/textarea` | есть |
| Data Display | `card/`, `avatar/` (+group), `badge/`, `empty/`, `link/`, `menu/link/` | есть |
| Навигация | `pagination/`, `tab/group` (tablist), приложение на `$mol_book2_catalog` (`app/page/sb/*`) | частично |
| Feedback | `alert/` | есть |
| Служебное | `testing/`, `app/` (витрина, демо-sweep, negative controls) | есть |

## Недостающее (минимум к закрытию)

Батчи ниже — порядок реализации. Фаза из PLAN §6.

### Батч A — Inputs: Logical (доделать Tabs, Segmented) + группировка каталога
1. **Tabs** — APG связка tab↔tabpanel: панели с `role=tabpanel`, `aria-controls`/
   `aria-labelledby`, roving tabindex + стрелки (ядро `composite`), «выбор следует за
   фокусом» опцией. Фаза 0.
2. **Segmented** — roving tabindex + стрелки/Home/End через `composite`, семантика
   radiogroup/radio (по antd: опции-радио). Фаза 0–2.
3. **Группировка каталога** (TODO.md п.2/6): маленький неакцентный заголовок группы в
   нав-меню витрины (`Input: Logical`, `Input: Field`, `Navigation`, `Overlays`, …) —
   локальный патч `app/page/sb` (каталог), не библиотечный компонент.

### Батч B — Inputs: Field
4. **`select`** (single) — новый на ядрах (`collection`/`composite` + `popper` + `field`),
   antd Select: `value?`, options-словарь, disabled-опции, placeholder, popup listbox
   (role=option/aria-selected), Escape/клик мимо, фокус-возврат триггеру. Фаза 1.
5. **`select/multiple`** (Multiselect) — то же + множественный `values`, чипы удаления,
   `aria-multiselectable`. Фаза 1.
6. **`input/number`** (InputNumber) — `$eve_input` + степпер/валидация/шаг/мин/макс
   (семантика antd InputNumber). Фаза 2.
7. **`input/date`** (InputDate) — дата-поле: ISO-значение, min/max, валидация,
   `aria-invalid` при видимой ошибке (поле — через контракт `field`). Фаза 3 (MVP: поле).

### Батч C — Оверлеи
8. **`dialog`** (Modal) — на `dismissable`: `role=dialog`, `aria-modal`, заголовок/контент/
   футер, отменяемое закрытие, возврат фокуса. Фаза 1.
9. **`popover`** — на `popper`: триггер + контент, title, placement. Фаза 1.
10. **`tooltip`** — задержки hover 500мс / focus-visible 300мс, `aria-describedby`,
    Escape скрывает (WAI-ARIA tooltip). Фаза 1.
11. **`toast`** (+ `toast/bar`-контейнер) — уведомления с таймером, закрытие,
    role=status/alert. Фаза 1 (bog `ui_toast`).

### Батч D — Навигация (book-подобное)
12. **`breadcrumb`** — `nav`/`ol`, ссылки-пункты, сокращение середины (ellipsis), по antd.
    Фаза 2.
13. **`menu`** (inline/vertical, selectable) — витрина групп; опционально следом.

### Батч E — UX-дырка идентики (обязательно, в конце)
14. Клик по опции `identity/select` в закреплённой сессии → явное действие
    «Переключить на <бренд> →»: навигация `$mol_state_arg.link({ identity: name })`
    (не отложенная запись `value`+reload); строгость сессии сохраняется, тесты select —
    под новую семантику.

## Что осознанно вне этого прохода (отложено)

`table` (отдельный проект, PLAN §5), `form` (правила/сообщения), `combobox`, семейство
дат (`calendar`/`time`), `upload`, `transfer`, `tree`, `collapse`, `steps`, `drawer`,
`progress`, `spin`, `skeleton`, `statistic`, … — чек-лист parity в
[TODO_COMPONENTS.md](../../TODO_COMPONENTS.md) остаётся источником истины, галочки
поднимаем по мере закрытия.

## Связанные хвосты TODO.md

* `blur` для поверхностей, `eve_flex` в плагины, тема-редактор, нормализация
  `prop \value`-оверрайдов — не трогаем в этом проходе (вне базового набора).
* `pagination flex_wrap` — проверить канал `wrap` (TODO.md) — отложено.
