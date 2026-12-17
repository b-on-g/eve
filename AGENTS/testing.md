# Тесты в $mol / MAM

## Где живут

- Файлы **`*.test.ts`** рядом с модулем (или **`*.web.test.ts`** / **`*.node.test.ts`** только для платформы).
- MAM собирает **`web.test.js`** / **`node.test.js`** и **запускает тесты после сборки** (в Node — полный бандл приложения + тесты).

## API

- Обёртка **`$mol_test({ ... })`** — объект «имя сценария → функция».
- Функция получает **`$`** — контекст окружения (глобаль с модулями).
- Проверки: **`$mol_assert_equal`**, **`$mol_assert_ok`** и др. из **`$mol_assert`**.

Пример минимального теста:

```ts
namespace $ {

	$mol_test( {

		'my scenario'( $ ) {

			$mol_assert_equal( 1 + 1, 2 )

		},

	} )

}
```

Для **view-классов** часто делают `const x = new My_view(); x.$ = $`, чтобы подставить окружение (как в `mol/view/view/view.test.ts`).

## Запуск

1. **Сборка модуля** (подтянет и выполнит тесты):  
   `npm start eve/app`  
   или из корня MAM: **`npx mam eve/app`**.
2. **В браузере**: открыть **`/-/test.html`** у модуля — подгружается **`web.test.js`**, тесты гоняются при загрузке (удобно с breakpoints).
3. **Дев-сервер** `npm start`: при открытии приложения с **`index.html`** пересборка и перезагрузка; смотри лог консоли на падения тестов.

После сборки MAM запускает **`node eve/app/-/node.test.js`**: часть тестов из зависимостей (`$mol_state_local` и др.) пишет в **`~/.local/share/mol_state_local`**. Нужны права на домашний каталог; в sandbox/CI без этого шаг может упасть с `EACCES` — на обычной машине обычно ок.

## Зависимости между тестами

Сборщик **упорядочивает тесты по графу зависимостей модулей** (сначала нижние модули), чтобы при падении было проще локализовать причину.

## Практика для Eve

- Логику в **`*.view.ts`** (реактивные свойства, чистые ветки) выносить так, чтобы её можно было дернуть из **`$mol_test`** без полного DOM — как в **`eve/selection/multiple/multiple.test.ts`**.
- Для UI с DOM — создавать инстанс view, задавать **`.$`**, вызывать **`dom_tree()`** и проверять узел (паттерн из тестов **`$mol_view`**).

## Стратегия тестов Eve

Слои снизу вверх (обязательны первые четыре; геометрия/VR — только для правленой вёрстки):

1. **Сценарии пользователя** — `$mol_test`, инстанс через `new X; x.$ = $` или `Klass.make({ $ })`, состояние
   дёргаем через каналы, DOM — через `dom_tree()`. Каждая фича — хотя бы один сценарий. Никакого Playwright.
2. **Conformance-suite** (`testing/`, аналог Fluent `isConformant` / MUI `describeConformance`) — одна строка
   на компонент плюс категорийный suite:
   - `$eve_testing_conformance( $eve_x, { role, attr, channels, skip } )` — одиночный DOM-узел, `attr()` → DOM,
     ожидаемые атрибуты/роль, round-trip каналов, контент без дыр;
   - `$eve_testing_action` (кнопки/ссылки: Enter/Space по APG, disabled блокирует), `$eve_testing_toggle`
     (checkbox/switch/radio: aria-checked ↔ состояние, `mixed`, disabled);
   - в дальнейшем — `field`, `overlay`, `collection` (roving tabindex, Escape-иерархия, возврат фокуса,
     Home/End/typeahead) по мере появления ядер `$eve_composite` и др.
3. **Сценарии поверх suite** — то, что suite не покрывает: `variant()` ↔ состояние, `click_toggle`,
   деградация ошибок (`hint_safe`), `sub_visible`, интеграция «компонент + selection».
4. **Демо-контракт** — смоук демо-страниц `eve/app/page/components/*`: страница рендерится без
   `mol_view_error`, видны `[role=…]` ожидаемого виджета. Роутинг/ссылки мокаем через
   `$eve_testing_state_arg_safe( $, 'param=spread' )` (в node `$mol_state_arg.href()` пустой — иначе
   `new URL` падает; мок ставим **до** первого рендера — `uri_native` резолвится лениво).
   Обобщённый авто-sweep (`app/page/components/components.test.ts`):
   - перебирает всё семейство `$eve_app_page_components_*` из `$`-неймспейса (новые страницы
     подхватываются автоматически — отдельный тест писать не нужно);
   - для каждой страницы рендерит её целиком и каждый spread каждого `$mol_book2_catalog`
     (`spread_ids()` + `param`), падение компонента в любом spread — красный прогон;
   - ошибки агрегируются в список `path: param=id (причина)` — отчёт показывает все битые страницы
     за один прогон, а не первую;
   - «тишина = падение»: сами страницы тоже asserted (`pages.length > 5`), чтобы пустой перечень
     не проходил молча.
5. **Геометрия/визуал/VR** — только браузер (`/-/test.html`, CDP, `$bog_rec`), только для правленой вёрстки
   (канон bog). В node не меряем размеры и фокус.

**Negative control — обязателен**: «тишина = падение». Общая охрана — `eve/app/app.test.ts`
(`'eve: test suite is wired'` — проверяет, что conformance/action/toggle/пилотные тесты реально в бандле).
Пустой/отвалившийся набор валит прогон.

## Шаблон тест-файла компонента

```ts
namespace $ {

	class $eve_x_test extends $eve_x {
		log = [] as Event[]
		override event_click( next?: Event ) {
			if( next ) this.log.push( next )
			return super.event_click( next! )
		}
	}

	function x_make( $: $ ) {
		const view = new $eve_x_test()
		view.$ = $
		return view
	}

	$eve_testing_conformance( $eve_x, {
		role: 'checkbox',
		attr: { 'role': 'checkbox', 'aria-checked': 'false' },
		channels: { 'checked': true },
	} )

	$eve_testing_toggle( {
		make: x_make,
		disable: ( view, on )=> { view.disabled( on ) },
		toggle: ( view, event )=> { view.event_click( event ) },
		check: view => view.checked(),
		aria: view => view.aria_checked(),
	} )

	$mol_test( {

		'x: свой концепт-кейс'( $ ) {
			const view = x_make( $ )
			$mol_assert_equal( view.variant(), 'outline' )
		},

	} )

}
```

Чеклист сценариев по категориям (поверх suite): кнопка — активация мышью/Enter/Space, disabled (обе формы),
ошибка действия → статус/спек, hint деградирует; поле ввода — value round-trip, label-связка, `aria-invalid`
только при видимой ошибке, allowClear; toggle-group — roving, `aria-checked/mixed`, «выбор следует за фокусом»,
пропуск disabled; оверлей — стек, Escape отменяемый, возврат фокуса, клик по барьеру; data-display —
пустые данные, сортировка/фильтр источником данных (не DOM).

## Property-покрытие (100% свойств, обязательно)

Свойства виджета инвентаризируются **автоматически** из цепочки прототипов
(`$eve_testing_props`, `testing/props.ts`): всё, что класс добавляет поверх `$mol_*`-механики, —
его свойства. Каждому свойству — базовый тест `$eve_testing_props_suite`: читается, устанавливается
(канал) или подменяется (слот), **рендерится с этим значением** без `[mol_view_error]` и перечитывается.
Два механизма гарантируют полноту:

1. **`$eve_testing_props_suite( klass, { samples, handlers, skip } )`** — один тест на каждое свойство
   плюс `inventory is exact`: мёртвые записи `skip`/`samples`/`handlers` валят прогон.
2. **Negative control в `app/app.test.ts`** (`eve: every widget has property coverage`): перебирает все
   `$eve_*`-классы — `$mol_view`-наследники; класс без `$eve_testing_props_suite` в реестре
   (`$eve_testing_props_registry`) валит прогон списком. Пропустить свойство нельзя — оно либо
   покрыто, либо указано в `skip` с причиной.

Классификация свойств (`testing/props.ts`): **channel** (записываемый, arity ≥ 1 — в view.tree это
`name? value`; `$mol_mem`-обёртка намеренно сохраняет арность) — round-trip записью; **derived**
(readonly-слот: константа view.tree `name value`, перекрывается подклассом) — рендер со значением
через shadowing в `$eve_testing_make( klass, $, { slot: value } )`; **factory** — вызывается
(keyed — с ключом `''`, plain — без), с `samples` подменяется готовым view; **handler** —
вызывается с `$eve_testing_click_event()` (или значением из `samples`), распознаётся по имени
(`event_*`, `*_click/request/press/...`, диспетчеры `click/toggle/show/...`); нестандартные
диспетчеры перечисляются в `handlers`.

`skip` — крайняя мера, `name: причина`. Пустой `samples` тоже валиден: baseline-значения читаются
из самого виджета, но именованные сэмплы дают более честный рендер «с таким свойством».

## DoD тестирования (обязательно для агентов-разработчиков)

1. `*.test.ts` рядом с компонентом; conformance + категорийный suite + сценарии (слои 1–3).
2. `$eve_testing_props_suite` на каждый `$eve_*`-класс — `$mol_view`-наследник (100% свойств).
3. Демо-контракт (слой 4), если у компонента есть демо-страница.
4. `npx mam eve/app` зелёный + `node eve/app/-/node.test.js` → `All tests passed`.
5. Никаких «пустых» `$mol_test`-кейсов и снапшотов вместо поведенческих ассертов: ассертим семантические
   инварианты, не HTML-строки.
6. Компонент без проходящего набора тестов не считается готовым.

## CI

Падение теста валит сборку (MAM сам гоняет `node.test.js` после сборки; проверено негативным контролем).
В `.github/workflows/deploy.yml` добавлен явный шаг `Test`: повторный прогон `node eve/app/-/node.test.js`
плюс проверка `All tests passed` и `count > 0` (защита от пустого набора).

## Ловушки view.tree (ловятся демо-sweep'ом, но их нужно знать)

Эмпирически проверено на компиляторе `mol/view/tree2` (эталоны: `mol/view/tree2/to/js/test/ex/*.view.tree`):

1. **Голое слово — биндинг/идентификатор, а не строка.** `modifiers /` + `underline` компилируется
   в `return underline` и падает `ReferenceError` в рантайме. Строка — только `\underline`.
   Ключевые слова (`true`/`false`/`null`/числа) — исключение.
2. **Словарь — `x *` (с пробелом!)** + пары `ключ \значение` → `{ key: 'значение' }`. Слипшийся `x*` — это
   ключевой канал (multiprop), у него другая семантика.
3. **Ключевой канал `x*` задаёт одно значение на все ключи** (`x* \`value\``). Per-key значения строками
   view.tree не пишутся: одноимённые props при компиляции смерживаются и обязаны иметь одинаковый default
   (`Need an equal default values`), literal-key форма `Name*key` — для фабрик под-компонентов. Данные
   per-key — словарём (`opts *`) плюс `@$mol_mem_key`-метод с чтением словаря (см. `avatar_name(id)`).
4. **Сырой код демо-плейграундов** (`default_source \`...) компилируется тем же компилятором в рантайме
   (`$mol_view_tree2_to_js` + eval) — те же правила. Ошибки там всплывают при рендере демо-страницы.

Статический прогон по всем `*.view.tree` (без сгенерированных `/-view.tree/` и `app/-`):

```sh
python3 - <<'PY'
import re, glob
bare = re.compile( r'^[a-z][a-zA-Z0-9_]*$' )
for p in glob.glob( '**/*.view.tree', recursive=True ):
    if '/-view.tree/' in p or '/-/' in p: continue
    for i, l in enumerate( open( p ).read().split( '\n' ), 1 ):
        s = l.strip()
        if not s or s[0] in '\\\\-^<' or s.endswith( '\\' ): continue
        if bare.match( s ) and s not in ( 'true', 'false', 'null' ):
            print( f'{p}:{i}: {s}' )
PY
```
