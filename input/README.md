# `$eve_input` — текстовое поле ввода

Ядро слоя 2 (PLAN §5): **тонкий** подкласс стокового `$mol_string`, обёрнутый
в контракт `$eve_field` (подпись/описание/ошибка/required) и материал
`$eve_surface`. Паритет с **Ant Design `Input`**: value round-trip, allowClear,
maxlength, placeholder, disabled/readOnly в двух формах.

## Почему тонкий подкласс стока

Инпут — «самый честный» контрол: почти всё умеет сток (`$mol_string`:
`value?`, `hint` → placeholder, `length_max` → maxlength, `type?`,
`keyboard`, `disabled`). Eve добавляет только дизайн-системное:
`$eve_surface`-материал, полевой контракт `$eve_field` (label/descr/error →
ARIA) и allowClear. Никакой своей логики ввода — различия против antd живут
в решённых допущениях (PLAN §5): без suffix/prefix-слотов, без видимого
счётчика символов, размеры через `size?` дизайн-системы (не императивный
радиус).

## Контракт (каналы)

| Канал / метод | Умолчание | Смысл |
| --- | --- | --- |
| `value?` | пусто | управляемое/неуправляемое значение (round-trip в DOM) |
| `hint?` | пусто | placeholder |
| `clearable?` | `false` | показывать affordance очистки (allowClear) |
| `clear?event` | — | событие очистки: `preventDefault` оставляет значение |
| `readonly?` | `false` | readOnly контрольки (вторая форма «выключено») |
| `disabled?` | `false` | нативное disabled + `aria-disabled` (из `$eve_field`) |
| `length_max?` | `+Infinity` | maxlength |
| `type?` / `keyboard?` | `\text` | тип поля / виртуальная клавиатура |

Обе формы disabled по конвенции eve: `disabled?` — «пропадает из таб-порядка»
(нативная), `readonly?` — «фокус есть, ввода нет».

### Управляемое и неуправляемое значение (канал `value?`)

Одна форма на два режима. Без внешней записи канал держит значение сам
(uncontrolled, `value(next?)` пишет в память мемо-свойства). Управляемость —
через **переопределение канала** на своё хранилище (модель, состояние роутера):

```ts
override value( next?: string ) {
	if( next !== undefined ) model.text( next )
	return model.text()
}
```

Так же это работает у стоков ($mol-каналы «свой store снаружи»), и это же
покрыто тестом `input: controlled value delegates to the owner store`.
Прямая запись `value('')` — очистка (allowClear вызывает ровно её),
`clear?event` с `preventDefault` — отмена очистки (конвенция событийных
каналов eve).

## `$eve_input_textarea` (`input/textarea/`)

Многострочный сестринский класс: `$mol_textarea_edit` **не** подкласс
`$mol_string` (сестринский сток), поэтому textarea не наследует
`$eve_input`, а повторяет его структуру с контролом `$mol_textarea_edit`.
Волне 2 остаётся вынести общий `$eve_input_base` с текстовым стоком, когда
семейство вырастет (number/date/…).

## Тесты

`input.test.ts` + `input/textarea/textarea.test.ts`: conformance +
категорийный suite `$eve_testing_field` + сценарии antd-паритета:
value round-trip в DOM, uncontrolled/controlled, allowClear (+`preventDefault`),
disabled/readOnly двух форм, maxlength/placeholder, скрытие Clear, textarea —
многострочный сток. Демо-страница — `app/page/components/input/` (Basic,
States (ошибка/required), Disabled/ReadOnly, Textarea), её raw-исходники
ловятся sweep-тестом `demo: every showcase page and spread renders without errors`.

Волне 2: suffix/prefix (по demand), счётчик символов (по demand), размеры,
`state_arg`-демо-управление, миграция `select`/`split` на этот базис.

## Таксономия семейства (из исходного README)

```
- inputs

-- logical
--- checkbox
--- radio

-- field (основаннные на поле ввода)
--- select
--- text
--- textarea
--- number
--- date
```
