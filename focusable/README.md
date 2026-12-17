# $eve_focusable — фокусируемый элемент

**Почему.** Ariakit Focusable — базовый слой всех интерактивных элементов:
`focus-visible`, две формы disabled, ловушка фокуса. Без явного ядра каждая
кнопка/пункт/слой изобретает tabindex и `aria-disabled` по-своему, а
алгоритмы фокуса становятся нетестируемыми.

## Контракт

* `focused()` — унаследован от `$mol_view` (мол ведёт фокус через
  `$mol_view_selection`); `data-focus` — производный атрибут.
* `focus_visible?` — фокус «видим» только при клавиатурной навигации.
  `:focus-visible` в node недоступен (jsdom не знает модальность), поэтому
  детект — через явные события: `keydown` ставит модальность «клавиатура»,
  `pointerdown` снимает, `focus`/`blur` обновляют `focus_visible?`.
  Канал пишется и руками — для виджетов с собственной логикой (тултип по
  `focus-visible`).
* **Две формы disabled** (decisions/ariakit §5):
  * `disabled? true` → атрибут `disabled`, `tab_index() = -1` — настоящий
    disabled **пропускается табом и стрелками** (`nav_allowed() === false`);
  * `disabled? true` + `accessible_when_disabled? true` → `aria-disabled="true"`,
    `tab_index() = 0` — элемент **остаётся в порядке навигации**, но не
    активируется (тулбары, «чего не хватает» на кнопке отправки).
* `focus_trap?` — ловушка фокуса для модалок: Tab зацикливается внутри
  `focus_items()` (фокусируемые потомки узла в DOM-порядке).
  Сам алгоритм — чистая функция `$eve_focusable_cycle(items, current, backward)`:
  node-тестируем без DOM и без геометрии.

## Стилизация

Только разрешённые атрибуты (decisions/ariakit §7): `[data-focus-visible]`,
`[aria-disabled]` — в `focusable.view.css.ts`; `[disabled]` обязан совпадать
с `:disabled` по контракту Ariakit.

## Грабли

* Активация по Enter/Space и roving-таб-остановки — задачи `$eve_composite`/
  `$eve_testing_action`, сюда они не входят: ядро отвечает только за фокус.
* `focus_items()` сознательно DOM-ориентированный (`querySelectorAll<HTMLElement>`):
  в ловушку попадают нативные инпуты и ссылки, а не только `$eve_*`-виджеты.
  В node он работает (jsdom умеет `querySelectorAll`), но позиции фокуса в
  тестах проверяются только там, где они не зависят от геометрии.
