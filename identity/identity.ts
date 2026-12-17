namespace $ {

	// ============================================================
	// Контракт идентики бренда (design language contract)
	// ============================================================
	//
	// Идентика = Theme (цвет, радиусы по ratio, отступы, motion)
	//          + Typography map (роль → текстовый стиль бренда)
	//          + Surface registry (ключ → рецептура поверхности)
	//          + Component bindings (часть компонента → рецептура + текст)
	//
	// Переиспользуемый сток работает только с семантическими РОЛЯМИ и
	// КЛЮЧАМИ этого файла. Бренд-пак описывает их через $eve_identity_define
	// строго: роль может указывать только на СУЩЕСТВУЮЩИЙ стиль бренда либо
	// на null («бренд этой ролью не пользуется»). Если роль используется
	// компонентом, а пак дал null — падение, а не молчаливый фолбэк.

	/** Семантические текстовые роли. Бюджет контракта: не расширять без нужды ≥2 брендов. */
	export const $eve_identity_text_roles = [
		'heading',
		'subheading',
		'body',
		'caption',
		'button_label',
		'link_text',
		'field_label',
		'field_hint',
		'field_error',
		'input_text',
		'chip_label',
		'badge_text',
		'tab_label',
		'menu_item',
		'option_text',
	] as const

	export type $eve_identity_text_role = typeof $eve_identity_text_roles[ number ]

	/** Текстовый стиль в рамках одного бренда. Имя стиля — ключ словаря text_styles. */
	export type $eve_identity_text_style = {
		/** Размер шрифта в rem-долях (0.875 = 14px при базе 16) */
		readonly size: number
		/** Множитель высоты строки */
		readonly line: number
		/** Насыщенность (100..900) */
		readonly weight: number
		/** Гарнитура бренда (css font stack); пустое — наследуется */
		readonly font?: string
	}

	/** Рецептура поверхности: материал $eve_surface в словаре палитры. */
	export type $eve_identity_surface = {
		readonly color: $eve_palette_color
		readonly variant: $eve_palette_variant
	}

	/**
	 * Привязка части компонента: поверхность (ключ реестра бренда ИЛИ
	 * инлайн-рецептура) и, опционально, текстовая роль поверхности.
	 */
	export type $eve_identity_part< Surfaces extends Record< string, $eve_identity_surface > = Record< string, $eve_identity_surface > > = {
		readonly surface: keyof Surfaces | $eve_identity_surface
		readonly text?: $eve_identity_text_role | null
	}

	/**
	 * Компонентные слоты: агрегаты, у которых есть собственное «мнение»
	 * о том, как выглядят их части. У брендов без таких агрегатов —
	 * переопределение одного слота целиком (строго все части).
	 */
	export const $eve_identity_component_parts = {
		segmented: [ 'substrate', 'option', 'plate' ],
	} as const

	export type $eve_identity_component_name = keyof typeof $eve_identity_component_parts

	export type $eve_identity_part_name< Comp extends $eve_identity_component_name > =
		typeof $eve_identity_component_parts[ Comp ][ number ]

	/**
	 * Мнение unstyled-ядра по умолчанию (на языке контракта палитры).
	 * Бренд без собственных агрегатов наследует его как есть,
	 * бренд с агрегатами перекрывает целиком в components.
	 */
	export const $eve_identity_part_defaults: Record< $eve_identity_component_name, Record< string, $eve_identity_part > > = {
		segmented: {
			substrate: { surface: { color: 'low', variant: 'solid' }, text: null },
			option: { surface: { color: 'primary', variant: 'ghost' }, text: 'option_text' },
			plate: { surface: { color: 'primary', variant: 'solid' }, text: null },
		},
	}

	/** Пак бренда: свободный тип для реестра (детали — в $eve_identity_define). */
	export type $eve_identity_pack = {
		readonly name: string
		readonly title: string
		/** Имена пресетов тем ($eve_palette_theme.name), разрешённые этой идентикой */
		readonly themes: readonly string[]
		/** Тема, на которую садится сессия при переключении на эту идентику */
		readonly theme_default: string
		readonly text_styles: Record< string, $eve_identity_text_style >
		readonly text_roles: Record< $eve_identity_text_role, string | null >
		readonly surfaces: Record< string, $eve_identity_surface >
		readonly components?: Partial< Record< $eve_identity_component_name, Record< string, $eve_identity_part > > >
	}

	// ============================================================
	// Конструктор пака со строгой проверкой на типах
	// ============================================================

	/**
	 * Единственный способ описать бренд-пак. Типы гарантируют:
	 * 1) text_roles покрывает КАЖДУЮ роль контракта (Record) — роль либо
	 *    указывает на СУЩЕСТВУЮЩИЙ стиль из text_styles этого пака, либо null
	 *    («бренд этой ролью не пользуется; использующий её компонент упадёт»);
	 * 2) surface в привязках — либо СУЩЕСТВУЮЩИЙ ключ реестра поверхностей
	 *    бренда, либо инлайн-рецептура из словаря палитры;
	 * 3) переопределение компонента — строго ВСЕ его части разом
	 *    (нельзя перекрыть plate и забыть option, как и «нет таких наборов» —
	 *    тогда components вообще не передаётся и действует мнение ядра).
	 */
	export function $eve_identity_define<
		Styles extends Record< string, $eve_identity_text_style >,
		Surfaces extends Record< string, $eve_identity_surface >,
	>(
		pack: {
			readonly name: string
			readonly title: string
			readonly themes: readonly string[]
			readonly theme_default: string
			readonly text_styles: Styles
			readonly text_roles: Record< $eve_identity_text_role, keyof Styles | null >
			readonly surfaces: Surfaces
			readonly components?: {
				readonly [ Comp in $eve_identity_component_name ]?:
					Record< $eve_identity_part_name< Comp >, $eve_identity_part< Surfaces > >
			}
		}
	): $eve_identity_pack {
		return pack as unknown as $eve_identity_pack
	}

	// ============================================================
	// Сессия идентики: строгие резолверы
	// ============================================================
	//
	// Одна сессия рендера живёт СТРОГО в одной идентике. Первый резолвер
	// закрепляет («локает») её; попытка любого селектора переключиться на
	// другую идентику после этого — падение, а не тихое смешение брендов.
	// Переключение идентики = новая сессия (пребилд/перезагрузка).

	export class $eve_identity_failure extends Error {
		override name = '$eve_identity_failure'
	}

	let session_pack: $eve_identity_pack | null = null
	let session_locked = false
	let default_pack: $eve_identity_pack | null = null

	/**
	 * Идентика по умолчанию (точка входа приложения или тестовый харнес):
	 * сессия стартует в ней, пока её явно не закрепила другая.
	 */
	export function $eve_identity_default( pack: $eve_identity_pack ) {
		default_pack = pack
	}

	/** Имя идентики сессии (без закрепления) — для селекторов и отладки. */
	export function $eve_identity_session_name(): string | null {
		return session_pack?.name ?? null
	}

	/** Захват идентики сессией (явная активация при старте приложения). */
	export function $eve_identity_ensure( pack: $eve_identity_pack ) {
		if( !session_pack ) {
			session_pack = pack
			return
		}
		if( session_pack.name === pack.name ) return
		if( session_locked ) {
			throw new $eve_identity_failure(
				`Идентика «${ session_pack.name }» закреплена рендером: переключение на «${ pack.name }» в этой сессии запрещено. Переключение идентики — только новой сессией: перезагрузка с адресом «#!identity=${ pack.name }» (или «?identity=${ pack.name }»).`
			)
		}
		session_pack = pack
	}

	/** Активная идентика сессии. Первый вызов закрепляет её. */
	export function $eve_identity_active(): $eve_identity_pack {
		if( !session_pack && default_pack ) session_pack = default_pack
		if( !session_pack ) {
			throw new $eve_identity_failure( 'Идентика сессии не выбрана: $eve_identity_ensure( $eve_identity_mol | ... )' )
		}
		session_locked = true
		return session_pack
	}

	/** Снятие закрепления (тесты, пересборка сессии). */
	export function $eve_identity_reset() {
		session_pack = null
		session_locked = false
	}

	// ============================================================
	// Резолверы: все — fail-fast, никаких молчаливых фолбэков
	// ============================================================

	/** Роль → имя стиля бренда. Роль не покрыта паком — падение. */
	export function $eve_identity_text_style( role: $eve_identity_text_role ): {
		readonly name: string
		readonly style: $eve_identity_text_style
	} {
		const pack = $eve_identity_active()
		const name = pack.text_roles[ role ]
		if( !name ) {
			throw new $eve_identity_failure(
				`Роль «${ role }» не покрыта идентикой «${ pack.name }»: используйте роль, определённую брендом, либо определите её в паке (строго, без фолбэков).`
			)
		}
		const style = pack.text_styles[ name ]
		if( !style ) {
			throw new $eve_identity_failure( `Стиль «${ name }» роли «${ role }» отсутствует в идентике «${ pack.name }».` )
		}
		return { name, style }
	}

	/**
	 * Прямое имя стиля (escape hatch для демо витрины) — строго в рамках
	 * активной идентики: чужое или несуществующее имя — падение.
	 */
	export function $eve_identity_text_style_by_name( name: string ): $eve_identity_text_style {
		const pack = $eve_identity_active()
		const style = pack.text_styles[ name ]
		if( !style ) {
			throw new $eve_identity_failure(
				`Стиля «${ name }» нет в идентике «${ pack.name }»: стиль должен существовать в рамках того же бренда (в этой идентике есть: ${ Object.keys( pack.text_styles ).join( ', ' ) }).`
			)
		}
		return style
	}

	/** Имена тем, разрешённых активной идентикой. */
	export function $eve_identity_theme_names(): readonly string[] {
		return $eve_identity_active().themes
	}

	/** Тема строго своей идентики; чужая тема — падение. */
	export function $eve_identity_theme_assert( name: string ) {
		const pack = $eve_identity_active()
		if( !pack.themes.includes( name ) ) {
			throw new $eve_identity_failure(
				`Тема «${ name }» принадлежит другой идентике. В «${ pack.name }» разрешены: ${ pack.themes.join( ', ' ) }.`
			)
		}
	}

	/** Рецептура поверхности: ключ реестра бренда или инлайн-рецептура. */
	export function $eve_identity_surface_of( ref: string | $eve_identity_surface ): $eve_identity_surface {
		if( typeof ref !== 'string' ) return ref
		const pack = $eve_identity_active()
		const surface = pack.surfaces[ ref ]
		if( !surface ) {
			throw new $eve_identity_failure(
				`Поверхность «${ ref }» не существует в идентике «${ pack.name }» (есть: ${ Object.keys( pack.surfaces ).join( ', ' ) }).`
			)
		}
		return surface
	}

	/**
	 * Привязка части компонента: override идентики поверх мнения ядра.
	 * Неполный override отсекается типами при описании пака.
	 */
	export function $eve_identity_part( component: $eve_identity_component_name, part: string ): {
		readonly surface: $eve_identity_surface
		readonly text: $eve_identity_text_role | null
	} {
		const pack = $eve_identity_active()
		const bound = pack.components?.[ component ]?.[ part ]
			?? $eve_identity_part_defaults[ component ]?.[ part ]
		if( !bound ) {
			throw new $eve_identity_failure( `Часть «${ component }.${ part }» не описана контрактом идентики.` )
		}
		return {
			surface: $eve_identity_surface_of( bound.surface ),
			text: bound.text ?? null,
		}
	}

	/**
	 * Профиль используемых ролей (составляется из фактического потребления
	 * компонентами): роль из профиля обязана быть покрыта паком не-null.
	 * Вызывается в тестах паков и при старте витрины.
	 */
	export function $eve_identity_check_roles( pack: $eve_identity_pack, roles: readonly $eve_identity_text_role[] ) {
		for( const role of roles ) {
			if( !pack.text_roles[ role ] ) {
				throw new $eve_identity_failure(
					`Идентика «${ pack.name }» не покрывает используемую роль «${ role }»: используемое обязано быть определённым (строго).`
				)
			}
		}
	}

	/** Роли, которые использует витрина/сток Eve (профиль использования). */
	export const $eve_identity_book_roles: readonly $eve_identity_text_role[] = $eve_identity_text_roles

	// ============================================================
	// Styled-слой: генерация css-переменных стилей бренда
	// ============================================================
	//
	// Unstyled-ядро ($eve_text) потребляет фиксированные переменные
	// --eve_text_{size,line,wght,font}; каждый пак препребилдом прикладывает
	// свои правила [eve_text_variant="имя_стиля_бренда"] со значениями.
	// Все паки сидят в бандле статически: имена стилей локальны бренду
	// (bodyMd — $mol, ge_* — Geist, wb_* — Wildberries), поэтому коллизий нет,
	// а переключение идентики меняет только значения атрибутов в DOM.

	export function $eve_identity_text_styles_css( styles: Record< string, $eve_identity_text_style > ): string {
		const rules: string[] = []
		for( const name in styles ) {
			const style = styles[ name ]
			const vars = [
				`--eve_text_size: ${ style.size }rem`,
				`--eve_text_line: ${ style.line }`,
				`--eve_text_wght: ${ style.weight }`,
				...( style.font ? [ `--eve_text_font: ${ style.font }` ] : [] ),
			]
			rules.push( `[eve_text_variant="${ name }"]{${ vars.join( ';' ) };}` )
		}
		return rules.join( '\n' )
	}

}
