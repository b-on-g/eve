# $eve_presence — присутствие содержимого с анимациями

**Почему.** Оверлей должен исчезать «красиво»: содержимое нельзя выдернуть из DOM
в момент закрытия, иначе leave-анимация обрывается. Reka UI решает это слоем
`Presence`, Ariakit — полями `animating/mounted` в Disclosure store. Мы повторяем
ту же машину одним каналом-фазой, чтобы виджетам не приходилось помнить про
`transitionend`.

## Модель

`showed?` — целевое состояние (контракт `$eve_openable`). Запись `showed(next)`
одновременно двигает машину:

| фаза `presence()` | `showed()` | `animating()` | атрибуты |
| --- | --- | --- | --- |
| `closed` | false | false | — |
| `enter` | true | true | `data-open` + `data-enter` |
| `open` | true | false | `data-open` |
| `leave` | false | true | `data-leave` |

`mounted()` = `showed() || animating()` — «должен ли контент остаться в DOM»
(в точности формула Ariakit `mounted = open || animating`).

`presence_end()` — конец анимации: в браузере зовётся по `transitionend`/
`animationend`/таймауту, в тестах — напрямую (никакого ожидания таймеров).
`animated? false` отключает ожидание — фаза перепрыгивает в `open`/`closed`.

## Почему именно канал `presence`, а не три boolean

Четыре значения исключают несогласованные пары (`data-enter` и `data-leave`
одновременно), а `data-*`-атрибуты — производные (`data_open()`/`data_enter()`/
`data_leave()`), которые живут в `attr *` дерева. Стилизация — только по
разрешённым `data-*` (decisions/ariakit §7): `[data-enter]`/`[data-leave]` на
переходы, `@keyframes` — в raw `*.view.css` конкретного виджета.

## Грабли

* `showed(next)` с тем же значением анимацию не перезапускает (иначе каждый
  рендер перекатывал бы enter-переход).
* `data-open` отмечает «содержимое показано» (enter|open), а не «смонтировано»:
  уходящий слой уже не `data-open`, но ещё `mounted()` и `data-leave`.
* В node jsdom анимаций нет — машина обязана работать от событий (`presence_end`),
  а не от таймингов; таймеры остаются тонким browser-слоем виджета.
