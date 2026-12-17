# `$eve_field` — контракт поля ввода: label ↔ control, ошибка, required

Ядро слоя 2 (PLAN §5): аналог **Ariakit Form/Field** / **Reka `Field`**.
Обёртка `form-field` любой контрольки (input, textarea, select, radio…):
подпись, описание, ошибка, `required`, `disabled` — с корректной связкой ARIA.

## Почему обёртка-контракт, а не бейджевой миксин

Связка «подпись ↔ контрол» и `aria-describedby` описания и ошибки — это
**кросс-контрольный** контракт: одинаков у `input`, `textarea`, `select`,
`radio_group` (PLAN §5, «Form field stories»). Вынесенный `$eve_field`
позволяет каждой контрольке получить его наследованием, а `testing/field.ts`
($eve_testing_field) проверяет контракт категорийно — один suite на все поля.

Слот `control` оформлен по паттерну `$mol_form_field` (`control(): any`),
но наполнение — своё: описание, видимая ошибка, ghost-миксин атрибутов.

## Как атрибуты попадают на контрол

Пользовательское поле **не** биндит атрибуты само — оно просто назначает
контрол:

```tree
$eve_my_field $eve_field
	control <= Edit $mol_string
```

А контрактные атрибуты навешиваются на **DOM-узел** контрола через
`$eve_field_contract` ($mol_ghost-mиксин на `control()`): ghost смешивает
`attr *` контракта прямо в узел контрола (`aria-describedby`,
`aria-invalid`, `aria-required`, `aria-disabled`). Это развязывает руки:
контролом может быть сток (`$mol_string`) без eve-знаний о контракте.

## Контракт

| Канал / метод | Умолчание | Смысл |
| --- | --- | --- |
| `label?` | пусто | текст подписи; узел `Label` — `<label for=…>` |
| `label_for` | `control().dom_id()` | «привязка» подписи к контролу по id |
| `descr?` | пусто | описание (hint) под контролом |
| `error?` | пусто | текст ошибки |
| `error_visible?` | `false` | показана ли ошибка (смотри ниже) |
| `describedby` | id видимых `Descr`+`Error` | `aria-describedby` контрола |
| `aria_invalid` | `'true'` только у видимой ошибки | `aria-invalid` |
| `required?` | `false` | `aria-required` на контроле |
| `disabled?` | `false` | `aria-disabled` на контроле (и поле) |

## Ошибка ≠ текст ошибки

`error?` **не** показывается и **не** объявляется сам по себе: `aria-invalid`
и блок ошибки появляются только при `error_visible? = true` (и непустом
`error?`). Это позволяет держать «заряженную» ошибку валидации до первого
сабмита/татча (Ariakit Form: `meta.touched`), не озвучивая её скринридеру
заранее. Пустой `error?` при `error_visible? true` — тоже без `aria-invalid`.

## Тесты

`field.test.ts`: conformance + категорийный suite `$eve_testing_field`
(`testing/field.ts`: связка label↔control, `aria-describedby` из описания и
видимой ошибки, `aria-invalid` только при видимой ошибке, `aria-required`) +
сценарии: отсутствие `aria-describedby` без описания/ошибка-текст только при
видимой, `aria-disabled` при `disabled?`, узел `<label>`.

Волну 2: интеграция с `eve_form` (общий стейт ошибок), `$eve_field` для
`select`/`radio_group`/`number`/`date`.
