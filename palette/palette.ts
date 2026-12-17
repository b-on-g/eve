namespace $ {

	/**
	 * Цветовая математика палитры Eve.
	 *
	 * Все цвета живут в OKLCH и только при выводе в CSS приводятся к охвату sRGB.
	 * Хрома никогда не задаётся руками: она берётся как доля от максимально
	 * возможной для данного тона и светлоты, поэтому цвета остаются насыщенными
	 * и перцептивно равномерными во всём круге тонов.
	 */

	export type $eve_palette_oklch = {
		/** Светлота 0..1 */
		l: number
		/** Хрома */
		c: number
		/** Тон в градусах OKLCH */
		h: number
	}

	export type $eve_palette_rgb = {
		r: number
		g: number
		b: number
		a: number
	}

	/** Белые чернила для контента поверх цветных заливок */
	export const $eve_palette_ink_light: $eve_palette_oklch = { l: 1, c: 0, h: 0 }

	/** Почти чёрные чернила для контента поверх светлых заливок */
	export const $eve_palette_ink_dark: $eve_palette_oklch = { l: 0.15, c: 0.012, h: 285 }

	/** Нейтральный серый токен состояния disabled */
	export const $eve_palette_neutral: $eve_palette_oklch = { l: 0.55, c: 0, h: 0 }

	const deg = Math.PI / 180

	const rad = 180 / Math.PI

	function to_linear( val: number ) {
		return val <= 0.04045 ? val / 12.92 : Math.pow( ( val + 0.055 ) / 1.055, 2.4 )
	}

	function from_linear( val: number ) {
		return val <= 0.0031308 ? val * 12.92 : 1.055 * Math.pow( val, 1 / 2.4 ) - 0.055
	}

	export function $eve_palette_round( val: number, digits = 3 ) {
		const pow = Math.pow( 10, digits )
		return Math.round( val * pow ) / pow
	}

	/** OKLCH -> sRGB (каналы 0..1, альфа 1) */
	export function $eve_palette_oklch_rgb( col: $eve_palette_oklch ): $eve_palette_rgb {

		const h = col.h * deg
		const a = col.c * Math.cos( h )
		const b = col.c * Math.sin( h )

		const l_ = col.l + 0.3963377774 * a + 0.2158037573 * b
		const m_ = col.l - 0.1055613458 * a - 0.0638541728 * b
		const s_ = col.l - 0.0894841775 * a - 1.2914855480 * b

		const l = l_ * l_ * l_
		const m = m_ * m_ * m_
		const s = s_ * s_ * s_

		const r = + 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
		const g = - 1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
		const bb = - 0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s

		return {
			r: from_linear( r ),
			g: from_linear( g ),
			b: from_linear( bb ),
			a: 1,
		}
	}

	/** sRGB (0..1) -> OKLCH */
	export function $eve_palette_rgb_oklch( col: $eve_palette_rgb ): $eve_palette_oklch {

		const r = to_linear( col.r )
		const g = to_linear( col.g )
		const b = to_linear( col.b )

		const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
		const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
		const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b

		const l_ = Math.cbrt( l )
		const m_ = Math.cbrt( m )
		const s_ = Math.cbrt( s )

		const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
		const A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
		const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_

		return {
			l: L,
			c: Math.sqrt( A * A + B * B ),
			h: ( Math.atan2( B, A ) * rad + 360 ) % 360,
		}
	}

	/** Цвет помещается в охват sRGB */
	export function $eve_palette_in_gamut( col: $eve_palette_rgb ): boolean {
		const eps = 1e-4
		return col.r >= - eps && col.r <= 1 + eps
			&& col.g >= - eps && col.g <= 1 + eps
			&& col.b >= - eps && col.b <= 1 + eps
	}

	/**
	 * Приведение к охвату sRGB снижением хромы: тон и светлота сохраняются,
	 * поэтому ряд тонов остаётся ровным и ничего не «выгорает» в серый.
	 */
	export function $eve_palette_clip( col: $eve_palette_oklch ): $eve_palette_oklch {

		if( col.l <= 0 ) return { l: 0, c: 0, h: col.h }
		if( col.l >= 1 ) return { l: 1, c: 0, h: col.h }
		if( $eve_palette_in_gamut( $eve_palette_oklch_rgb( col ) ) ) return col

		let low = 0
		let high = col.c

		for( let i = 0; i < 24; ++i ) {
			const mid = ( low + high ) / 2
			if( $eve_palette_in_gamut( $eve_palette_oklch_rgb( { l: col.l, c: mid, h: col.h } ) ) ) {
				low = mid
			} else {
				high = mid
			}
		}

		return { l: col.l, c: low, h: col.h }
	}

	/** Максимальная хрома для заданных светлоты и тона внутри охвата sRGB */
	export function $eve_palette_chroma_max( col: $eve_palette_oklch ): number {

		if( col.l <= 0 || col.l >= 1 ) return 0

		const hi_test = { l: col.l, c: 0.6, h: col.h }
		if( $eve_palette_in_gamut( $eve_palette_oklch_rgb( hi_test ) ) ) return 0.6

		let low = 0
		let high = 0.6

		for( let i = 0; i < 24; ++i ) {
			const mid = ( low + high ) / 2
			if( $eve_palette_in_gamut( $eve_palette_oklch_rgb( { l: col.l, c: mid, h: col.h } ) ) ) {
				low = mid
			} else {
				high = mid
			}
		}

		return low
	}

	/**
	 * Тон палитры: светлота + доля от максимально возможной хромы.
	 * sat = 1 даёт самый насыщенный доступный цвет, sat = 0.3 приглушённый.
	 */
	export function $eve_palette_tone( h: number, l: number, sat: number ): $eve_palette_oklch {

		const chroma = $eve_palette_chroma_max( { l: l, c: 0, h: h } ) * sat

		return $eve_palette_clip( { l: l, c: chroma, h: h } )
	}

	/** Нормализация тона в диапазон 0..360 */
	export function $eve_palette_hue_norm( h: number ): number {
		return ( h % 360 + 360 ) % 360
	}

	/** Запись цвета в CSS: oklch(L% C Hdeg) или с альфой */
	export function $eve_palette_css( col: $eve_palette_oklch, alpha = 1 ): string {

		const l = $eve_palette_round( col.l * 100, 2 )
		const c = $eve_palette_round( col.c, 4 )
		const h = $eve_palette_round( $eve_palette_hue_norm( col.h ), 2 )
		const a = $eve_palette_round( alpha, 3 )

		const base = `oklch(${ l }% ${ c } ${ h }deg)`

		return a >= 1 ? base : `oklch(${ l }% ${ c } ${ h }deg / ${ a })`
	}

	/** Наложение цвета с альфой поверх подложки (как это делает браузер) */
	export function $eve_palette_over( fore: $eve_palette_rgb, back: $eve_palette_rgb ): $eve_palette_rgb {

		const a = fore.a

		return {
			r: fore.r * a + back.r * ( 1 - a ),
			g: fore.g * a + back.g * ( 1 - a ),
			b: fore.b * a + back.b * ( 1 - a ),
			a: 1,
		}
	}

	/** Относительная светимость WCAG */
	export function $eve_palette_luma( col: $eve_palette_rgb ): number {
		return 0.2126 * to_linear( col.r )
			+ 0.7152 * to_linear( col.g )
			+ 0.0722 * to_linear( col.b )
	}

	/** Контраст WCAG: 1..21 */
	export function $eve_palette_contrast( a: $eve_palette_rgb, b: $eve_palette_rgb ): number {

		const la = $eve_palette_luma( a )
		const lb = $eve_palette_luma( b )

		const hi = Math.max( la, lb ) + 0.05
		const low = Math.min( la, lb ) + 0.05

		return hi / low
	}

	/**
	 * Выбор чернил для контента поверх заливки: берутся белые или почти чёрные
	 * в зависимости от того, что даёт больший контраст.
	 */
	export function $eve_palette_readable_on( bg: $eve_palette_rgb ): $eve_palette_oklch {

		const light = $eve_palette_contrast( $eve_palette_oklch_rgb( $eve_palette_ink_light ), bg )
		const dark = $eve_palette_contrast( $eve_palette_oklch_rgb( $eve_palette_ink_dark ), bg )

		return light >= dark ? $eve_palette_ink_light : $eve_palette_ink_dark
	}

	export function $eve_palette_rgb_css( col: $eve_palette_rgb ): string {

		const r = $eve_palette_round( col.r * 255 )
		const g = $eve_palette_round( col.g * 255 )
		const b = $eve_palette_round( col.b * 255 )

		return `rgb(${ r } ${ g } ${ b })`
	}

	/** Порядок ступеней растяжки */
	export const $eve_palette_step_names = [
		'050', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950',
	] as const

	export type $eve_palette_step = typeof $eve_palette_step_names[ number ]

	/** Шкала растяжки: имя ступени -> светлота */
	export const $eve_palette_steps: Record< $eve_palette_step, number > = {
		'050': 0.97,
		'100': 0.93,
		'200': 0.86,
		'300': 0.77,
		'400': 0.68,
		'500': 0.58,
		'600': 0.49,
		'700': 0.40,
		'800': 0.31,
		'900': 0.22,
		'950': 0.15,
	}

	/**
	 * Полная растяжка тона: светлота идёт по шагам шкалы, а хрома следует
	 * куполообразной кривой с пиком в середине, как у естественных палитр.
	 */
	export function $eve_palette_ramp( h: number, sat: number, peak_l = 0.58 ): Record< $eve_palette_step, $eve_palette_oklch > {

		const ramp = {} as Record< $eve_palette_step, $eve_palette_oklch >

		for( const key of $eve_palette_step_names ) {
			const l = $eve_palette_steps[ key ]
			const dist = ( l - peak_l ) / 0.5
			const curve = Math.max( 0.15, 1 - 0.6 * dist * dist )
			ramp[ key ] = $eve_palette_tone( h, l, sat * curve )
		}

		return ramp
	}


	/**
	 * Генератор токенов темы Eve.
	 *
	 * Все значения токенов поверхностей считаются математикой палитры,
	 * а не перечисляются руками. Грамматика имён токенов живёт здесь же,
	 * поэтому генератор и потребители не могут разойтись.
	 */

	// ===============================
	// Грамматика осей
	// ===============================

	export const $eve_palette_colors = [
		'primary',
		'secondary',
		'tertiary',
		'danger',
		'warning',
		'success',
		'info',
		'lowest',
		'low',
		'medium',
		'high',
		'highest',
	] as const

	export type $eve_palette_color = typeof $eve_palette_colors[ number ]

	export const $eve_palette_levels = [
		'lowest', 'low', 'medium', 'high', 'highest',
	] as const

	export type $eve_palette_level = typeof $eve_palette_levels[ number ]

	export const $eve_palette_variants = [
		'solid', 'outline', 'soft', 'ghost', 'text',
	] as const

	export type $eve_palette_variant = typeof $eve_palette_variants[ number ]

	export const $eve_palette_parts = [
		'bg', 'text', 'border',
	] as const

	export type $eve_palette_part = typeof $eve_palette_parts[ number ]

	export const $eve_palette_states = [
		'enabled', 'hovered', 'pressed', 'selected', 'disabled', 'loading',
	] as const

	export type $eve_palette_state = typeof $eve_palette_states[ number ]

	export type $eve_palette_mode = 'dark' | 'light'

	export type $eve_palette_theme = {
		/** Служебное имя темы */
		readonly name: string
		/** Подпись темы для интерфейса */
		readonly title: string
		/** Значения атрибута mol_theme, под которыми применяется тема */
		readonly names: readonly string[]
		/** Тема наследуется корнем страницы */
		readonly root?: boolean
		readonly mode: $eve_palette_mode
		/** Тон основного цвета в градусах OKLCH */
		readonly hue: number
		/** Шаг тонов между основным, вторичным и третичным */
		readonly spread: number
		/** Общий множитель насыщенности: 1 — максимально доступная хрома */
		readonly sat: number
		/** Тон нейтралей: фон, уровни, серые */
		readonly neutral_hue: number
		/** Насыщенность нейтралей как доля от доступной хромы */
		readonly neutral_sat: number
		/** Светлота фона страницы */
		readonly back_l: number
		/**
		 * Радиус как отношение высоты: radius = height / radius_ratio.
		 * Часть spatial system вместе с height/padding — у каждого свой.
		 * 4 — классическая округлость мол (по умолчанию).
		 */
		readonly radius_ratio?: number
	}

	// ===============================
	// Грамматика имён токенов
	// ===============================

	/** --eve_surface_{color}_{variant}_{part}_{state} */
	export function $eve_palette_token(
		color: string,
		variant: string,
		part: string,
		state: string = 'enabled'
	): string {
		return `--eve_surface_${ color }_${ variant }_${ part }_${ state }`
	}

	export function $eve_palette_token_hue( color: string ): string {
		return `--eve_surface_${ color }_hue`
	}

	export function $eve_palette_token_size( size: string, property: string ): string {
		return `--eve_surface_size_${ size }_${ property }`
	}

	export function $eve_palette_token_radius( size: string ): string {
		return `--eve_surface_radius_${ size }`
	}

	export function $eve_palette_token_border( size?: string ): string {
		return size
			? $eve_palette_token_size( size, 'border' )
			: '--eve_surface_border_width'
	}

	export function $eve_palette_token_property( property: string ): string {
		return `--eve_surface_${ property }`
	}

	// ===============================
	// Пресеты тем
	// ===============================

	/** Классическая тема мол: прохладный сине-серый фон, синие контролы */
	export const $eve_palette_theme_dark: $eve_palette_theme = {
		name: 'mol_dark',
		title: '$mol dark',
		names: [ '$mol_theme_dark', '$eve_theme_mol_dark' ],
		root: true,
		mode: 'dark',
		hue: 281,
		spread: 70,
		sat: 1,
		neutral_hue: 282,
		neutral_sat: 0.30,
		back_l: 0.20,
		radius_ratio: 4,
	}

	export const $eve_palette_theme_light: $eve_palette_theme = {
		name: 'mol_light',
		title: '$mol light',
		names: [ '$mol_theme_light', '$eve_theme_mol_light' ],
		mode: 'light',
		hue: 281,
		spread: 70,
		sat: 1,
		neutral_hue: 282,
		neutral_sat: 0.10,
		back_l: 0.95,
		radius_ratio: 4,
	}

	/** Vercel Geist: почти чистые нейтрали, холодный акцент */
	export const $eve_palette_theme_geist_dark: $eve_palette_theme = {
		name: 'geist_dark',
		title: 'Vercel Geist dark',
		names: [ '$eve_theme_geist_dark' ],
		mode: 'dark',
		hue: 258,
		spread: 55,
		sat: 1,
		neutral_hue: 260,
		neutral_sat: 0.04,
		back_l: 0.02,
		radius_ratio: 6,
	}

	export const $eve_palette_theme_geist_light: $eve_palette_theme = {
		name: 'geist_light',
		title: 'Vercel Geist light',
		names: [ '$eve_theme_geist_light' ],
		mode: 'light',
		hue: 258,
		spread: 55,
		sat: 1,
		neutral_hue: 260,
		neutral_sat: 0.04,
		back_l: 1,
		radius_ratio: 6,
	}

	/** Gruvbox: тёплые приглушённые цвета ретро-терминала */
	export const $eve_palette_theme_gruvbox_dark: $eve_palette_theme = {
		name: 'gruvbox_dark',
		title: 'Gruvbox dark',
		names: [ '$eve_theme_gruvbox_dark' ],
		mode: 'dark',
		hue: 46,
		spread: 45,
		sat: 0.8,
		neutral_hue: 90,
		neutral_sat: 0.12,
		back_l: 0.277,
		radius_ratio: 4,
	}

	export const $eve_palette_theme_gruvbox_light: $eve_palette_theme = {
		name: 'gruvbox_light',
		title: 'Gruvbox light',
		names: [ '$eve_theme_gruvbox_light' ],
		mode: 'light',
		hue: 46,
		spread: 45,
		sat: 0.8,
		neutral_hue: 90,
		neutral_sat: 0.35,
		back_l: 0.94,
		radius_ratio: 4,
	}

	/** Wildberries (Default): фиолетовый бренд #a73afd (H 304.6) + оранжевый secondary #ff8533 (H 50.1), нейтраль MO #18181b/#242429 */
	export const $eve_palette_theme_wb_dark: $eve_palette_theme = {
		name: 'wb_dark',
		title: 'Wildberries dark',
		names: [ '$eve_theme_wb_dark' ],
		mode: 'dark',
		hue: 304.6,
		spread: 105.4,
		sat: 0.9,
		neutral_hue: 286,
		neutral_sat: 0.055,
		back_l: 0.21,
		radius_ratio: 5,
	}

	/** Wildberries (Default): фиолетовый бренд #a73afd (H 304.6) + оранжевый secondary #ff8533 (H 50.1), нейтраль MO #ffffff/#f6f6f9 */
	export const $eve_palette_theme_wb_light: $eve_palette_theme = {
		name: 'wb_light',
		title: 'Wildberries light',
		names: [ '$eve_theme_wb_light' ],
		mode: 'light',
		hue: 304.6,
		spread: 105.4,
		sat: 1,
		neutral_hue: 286,
		neutral_sat: 0.35,
		back_l: 1,
		radius_ratio: 5,
	}

	/** VK: синий акцент, нейтральный фон */
	export const $eve_palette_theme_vk_dark: $eve_palette_theme = {
		name: 'vk_dark',
		title: 'VK dark',
		names: [ '$eve_theme_vk_dark' ],
		mode: 'dark',
		hue: 258,
		spread: 60,
		sat: 1,
		neutral_hue: 260,
		neutral_sat: 0.05,
		back_l: 0.214,
		radius_ratio: 5,
	}

	export const $eve_palette_theme_vk_light: $eve_palette_theme = {
		name: 'vk_light',
		title: 'VK light',
		names: [ '$eve_theme_vk_light' ],
		mode: 'light',
		hue: 258,
		spread: 60,
		sat: 1,
		neutral_hue: 260,
		neutral_sat: 0.05,
		back_l: 0.946,
		radius_ratio: 5,
	}

	/** Все пресеты в порядке применения: корневая тема первой */
	export const $eve_palette_theme_presets: readonly $eve_palette_theme[] = [
		$eve_palette_theme_dark,
		$eve_palette_theme_light,
		$eve_palette_theme_geist_dark,
		$eve_palette_theme_geist_light,
		$eve_palette_theme_gruvbox_dark,
		$eve_palette_theme_gruvbox_light,
		$eve_palette_theme_wb_dark,
		$eve_palette_theme_wb_light,
		$eve_palette_theme_vk_dark,
		$eve_palette_theme_vk_light,
	]

	export type $eve_palette_theme_name = typeof $eve_palette_theme_presets[ number ][ 'name' ]

	const sizes: Record< string, { padding: string, height: string, font: string, border: string } > = {
		xs: { padding: '0.5rem', height: '1.75rem', font: '0.75rem', border: '1px' },
		s: { padding: '0.75rem', height: '2rem', font: '0.875rem', border: '1px' },
		m: { padding: '1rem', height: '2.5rem', font: '1rem', border: '1px' },
		l: { padding: '1.25rem', height: '3rem', font: '1.125rem', border: '1px' },
		xl: { padding: '1.5rem', height: '3.5rem', font: '1.25rem', border: '1px' },
	}

	const animations: Record< string, [ duration: string, easing: string ] > = {
		'slide': [ '0.3s', 'ease-out' ],
		'fade': [ '0.3s', 'ease-out' ],
		'scale': [ '0.3s', 'ease-out' ],
	}

	/** Селекторы применения темы: атрибут на узле и его наследование */
	function theme_selectors( theme: $eve_palette_theme ): string {

		const parts: string[] = []

		if( theme.root ) parts.push( ':root' )

		for( const name of theme.names ) {
			parts.push( `[mol_theme="${ name }"]` )
			parts.push( `:where( [mol_theme="${ name }"] ) [mol_theme]` )
		}

		return parts.join( ', ' )
	}

	// ===============================
	// Формулы значений
	// ===============================

	function hue( theme: $eve_palette_theme, color: $eve_palette_color ): number {

		switch( color ) {
			case 'primary': return theme.hue
			case 'secondary': return theme.hue + theme.spread
			case 'tertiary': return theme.hue - theme.spread
			case 'danger': return 27
			case 'warning': return 80
			case 'success': return 152
			case 'info': return 245
			default: return theme.hue
		}
	}

	function is_level( color: $eve_palette_color ): boolean {
		return ( $eve_palette_levels as readonly string[] ).indexOf( color ) >= 0
	}

	/**
	 * Все токены темы. Значения вычисляются по небольшому числу формул:
	 * заливки, отмывки и чернила выводятся из тонов палитры и правил
	 * прозрачности, поэтому настройка одного параметра перекрашивает всё.
	 */
	export function $eve_palette_theme_vars( theme: $eve_palette_theme ): Record< string, string > {

		const dark = theme.mode === 'dark'
		const vars: Record< string, string > = {}

		// Фон страницы и его тонированный нейтральный
		const back_l = theme.back_l
		const back = $eve_palette_tone( theme.neutral_hue, back_l, theme.neutral_sat )

		// Уровни поверхности — лестница вокруг фона
		const level_shift: Record< $eve_palette_level, number > = dark
			? { lowest: - 0.03, low: 0.02, medium: 0.06, high: 0.11, highest: 0.15 }
			: { lowest: 0.02, low: - 0.02, medium: - 0.06, high: - 0.10, highest: - 0.14 }

		const level_l = {} as Record< $eve_palette_level, number >
		let level_name: $eve_palette_level
		for( level_name in level_shift ) {
			level_l[ level_name ] = Math.min( 1, Math.max( 0, back_l + level_shift[ level_name ] ) )
		}

		// Правила прозрачности: отмывки состояний вместо дискретных серых.
		// Выбранность — устойчивое состояние: её отмывки постоянные и сильнее
		// наведения, но мягче нажатия.
		const wash = dark
			? {
				hover: 0.10, press: 0.25,
				selected: 0.16, selected_soft: 0.08,
				soft: 0.18, soft_hover: 0.28, soft_selected: 0.34, soft_press: 0.40,
			}
			: {
				hover: 0.08, press: 0.18,
				selected: 0.12, selected_soft: 0.06,
				soft: 0.12, soft_hover: 0.18, soft_selected: 0.24, soft_press: 0.28,
			}

		// Подложка страницы в RGB — база для расчёта контраста отмывок
		const back_rgb = $eve_palette_oklch_rgb( back )

		// Предпочтительные светлоты контента по состояниям
		const prefer: Record< $eve_palette_state, number > = {
			enabled: dark ? 0.82 : 0.30,
			hovered: dark ? 0.88 : 0.25,
			pressed: dark ? 0.76 : 0.36,
			selected: dark ? 0.79 : 0.33,
			disabled: dark ? 0.55 : 0.62,
			loading: dark ? 0.82 : 0.30,
		}

		// Контентный тон: светлота шагает в сторону от подложки, пока
		// контраст не достигнет целевого значения. Так темы с разным фоном
		// (включая светлый Gruvbox и чёрный Geist) гарантированно читаемы.
		const content_tone = ( h: number, sat_ratio: number, bg: $eve_palette_rgb, state: $eve_palette_state ) => {

			const sat = sat_ratio * theme.sat
			const bg_l = $eve_palette_rgb_oklch( { ... bg, a: 1 } ).l
			const step = prefer[ state ] >= bg_l ? 0.01 : - 0.01

			let l = prefer[ state ]

			for( let i = 0; i < 24; ++i ) {
				const col = $eve_palette_tone( h, l, sat )
				if( $eve_palette_contrast( $eve_palette_oklch_rgb( col ), bg ) >= 4.6 ) return col
				l += step
			}

			return $eve_palette_tone( h, l, sat )
		}

		// Приглушённый контент состояния disabled
		const muted = ( h: number ) => $eve_palette_tone( h, dark ? 0.55 : 0.62, 0.12 * theme.sat )

		// Наложение тона с альфой поверх фона страницы
		const over_back = ( col: $eve_palette_oklch, alpha: number ): $eve_palette_rgb => alpha
			? $eve_palette_over( { ... $eve_palette_oklch_rgb( col ), a: alpha }, back_rgb )
			: back_rgb

		const set = (
			color: $eve_palette_color,
			variant: $eve_palette_variant,
			part: $eve_palette_part,
			state: $eve_palette_state,
			value: string
		) => {
			vars[ $eve_palette_token( color, variant, part, state ) ] = value
		}

		const transparent = 'transparent'

		// Гарантия AA: заливка сдвигается по светлоте, пока пара чернил
		// к ней не даст контраст 4.5 и выше
		const safe_bg = ( bg: $eve_palette_oklch, state: $eve_palette_state ): $eve_palette_oklch => {

			let best = bg

			if( state === 'disabled' ) return best

			for( let i = 0; i < 16; ++i ) {
				const ink = $eve_palette_readable_on( $eve_palette_oklch_rgb( best ) )
				const ratio = $eve_palette_contrast( $eve_palette_oklch_rgb( ink ), $eve_palette_oklch_rgb( best ) )
				if( ratio >= 4.5 ) return best
				best = { ... best, l: best.l + ( dark ? - 0.01 : 0.01 ) }
			}

			return best
		}

		const solid_bg_of = ( h: number, l: number, sat: number, state: $eve_palette_state ) => {

			const sat_final = sat * theme.sat

			switch( state ) {
				case 'hovered': return safe_bg( $eve_palette_tone( h, l + ( dark ? 0.04 : - 0.04 ), sat_final ), state )
				case 'pressed': return safe_bg( $eve_palette_tone( h, l + ( dark ? - 0.06 : - 0.09 ), sat_final ), state )
				case 'selected': return safe_bg( $eve_palette_tone( h, l + ( dark ? - 0.03 : - 0.05 ), sat_final ), state )
				case 'disabled': return $eve_palette_tone( h, dark ? 0.32 : 0.86, sat_final * 0.25 )
				default: return safe_bg( $eve_palette_tone( h, l, sat_final ), state )
			}
		}

		const ink_on = ( bg: $eve_palette_oklch, state: $eve_palette_state ) => {

			if( state === 'disabled' ) return $eve_palette_neutral

			return $eve_palette_readable_on( $eve_palette_oklch_rgb( bg ) )
		}

		for( const color of $eve_palette_colors ) {

			const level = is_level( color ) ? color as $eve_palette_level : null
			const h = level ? theme.neutral_hue : hue( theme, color )

			// Светлота и насыщенность роли
			const main_l = level
				? level_l[ level ]
				: ( dark ? 0.57 : 0.52 )
			const main_sat = level ? theme.neutral_sat : 1

			// ===============================
			// solid: плотная заливка, контрастные чернила
			// ===============================

			const solid_bg: Record< $eve_palette_state, $eve_palette_oklch > = {
				enabled: solid_bg_of( h, main_l, main_sat, 'enabled' ),
				hovered: solid_bg_of( h, main_l, main_sat, 'hovered' ),
				pressed: solid_bg_of( h, main_l, main_sat, 'pressed' ),
				selected: solid_bg_of( h, main_l, main_sat, 'selected' ),
				disabled: solid_bg_of( h, main_l, main_sat, 'disabled' ),
				loading: solid_bg_of( h, main_l, main_sat, 'loading' ),
			}

			for( const state of $eve_palette_states ) {
				set( color, 'solid', 'bg', state, $eve_palette_css( solid_bg[ state ] ) )
				set( color, 'solid', 'text', state, $eve_palette_css( ink_on( solid_bg[ state ], state ) ) )
				set( color, 'solid', 'border', state, transparent )
			}

			// ===============================
			// soft: тонированная отмывка и цветной текст
			// ===============================

			const soft_alpha: Record< $eve_palette_state, number > = {
				enabled: wash.soft,
				hovered: wash.soft_hover,
				pressed: wash.soft_press,
				selected: wash.soft_selected,
				disabled: wash.soft * 0.35,
				loading: wash.soft,
			}

			// Текст подбирается против самого плотного состояния отмывки
			const main = $eve_palette_tone( h, main_l, main_sat * theme.sat )

			const soft_text = content_tone(
				h,
				level ? 0.35 : 0.85,
				over_back( main, wash.soft_press ),
				'enabled'
			)

			for( const state of $eve_palette_states ) {

				const text = state === 'disabled'
					? muted( h )
					: soft_text

				set( color, 'soft', 'bg', state, $eve_palette_css( main, soft_alpha[ state ] ) )
				set( color, 'soft', 'text', state, $eve_palette_css( text ) )
				set( color, 'soft', 'border', state, transparent )
			}

			// ===============================
			// outline: прозрачно, обводка и текст цветом роли
			// ===============================

			for( const state of $eve_palette_states ) {

				const bg_alpha = state === 'hovered'
					? wash.hover
					: state === 'pressed' ? wash.press
					: state === 'selected' ? wash.selected_soft : 0

				const text = state === 'disabled'
					? muted( h )
					: content_tone( h, level ? 0.35 : 0.9, over_back( main, bg_alpha ), state )

				// У выбранности обводка усиливается: чистый плотный тон роли
				// вместо смягчённого контентного, плюс мягкая подложка сверху прозрачного
				const border = state === 'selected' ? main : text

				set( color, 'outline', 'bg', state, bg_alpha ? $eve_palette_css( main, bg_alpha ) : transparent )
				set( color, 'outline', 'text', state, $eve_palette_css( text ) )
				set( color, 'outline', 'border', state, $eve_palette_css( border ) )
			}

			// ===============================
			// ghost: отмывки состояний, как у контентных элементов
			// ===============================

			for( const state of $eve_palette_states ) {

				const bg_alpha = state === 'hovered'
					? wash.hover
					: state === 'pressed' ? wash.press
					: state === 'selected' ? wash.selected : 0

				const text = state === 'disabled'
					? muted( h )
					: content_tone( h, level ? 0.35 : 0.9, over_back( main, bg_alpha ), state )

				// Выбранность ghost — заметная устойчивая отмывка
				set( color, 'ghost', 'bg', state, bg_alpha ? $eve_palette_css( main, bg_alpha ) : transparent )
				set( color, 'ghost', 'text', state, $eve_palette_css( text ) )
				set( color, 'ghost', 'border', state, transparent )
			}

			// ===============================
			// text: только контент, фон прозрачен всегда
			// ===============================

			for( const state of $eve_palette_states ) {

				const text = state === 'disabled'
					? muted( h )
					// Выбранность текстового варианта живёт только контентом: хрома полнее
					: content_tone( h, level ? ( state === 'selected' ? 0.45 : 0.35 ) : ( state === 'selected' ? 1 : 0.9 ), back_rgb, state )

				set( color, 'text', 'bg', state, transparent )
				set( color, 'text', 'text', state, $eve_palette_css( text ) )
				set( color, 'text', 'border', state, transparent )
			}

			vars[ $eve_palette_token_hue( color ) ] = `${ $eve_palette_round( $eve_palette_hue_norm( h ), 2 ) }deg`
		}

		// ===============================
		// Общие токены
		// ===============================

		vars[ '--eve_theme_hue' ] = `${ $eve_palette_round( $eve_palette_hue_norm( theme.hue ), 2 ) }deg`
		vars[ '--eve_surface_accent_hue' ] = `${ $eve_palette_round( $eve_palette_hue_norm( theme.hue + 180 ), 2 ) }deg`
		vars[ '--eve_surface_back' ] = $eve_palette_css( back )
		vars[ $eve_palette_token_property( 'border_width' ) ] = '1px'
		vars[ $eve_palette_token_property( 'transition_duration' ) ] = '0.3s'
		vars[ $eve_palette_token_property( 'transition_easing' ) ] = 'ease-out'

		let size: string
		for( size in sizes ) {
			const preset = sizes[ size ]
			vars[ $eve_palette_token_size( size, 'padding' ) ] = preset.padding
			vars[ $eve_palette_token_size( size, 'height' ) ] = preset.height
			vars[ $eve_palette_token_size( size, 'font' ) ] = preset.font
			vars[ $eve_palette_token_size( size, 'border' ) ] = preset.border
			vars[ $eve_palette_token_radius( size ) ] = `calc(var(${ $eve_palette_token_size( size, 'height' ) }) / ${ theme.radius_ratio ?? 4 })`
		}

		let anim: string
		for( anim in animations ) {
			const [ duration, easing ] = animations[ anim ]
			vars[ `--eve_a_${ anim }_duration` ] = duration
			vars[ `--eve_a_${ anim }_timing_func` ] = easing
		}

		return vars
	}

	/** Текст CSS со всеми темами. Корневая тема идёт первой и работает по умолчанию */
	export function $eve_palette_theme_css(
		themes: readonly $eve_palette_theme[] = $eve_palette_theme_presets
	): string {

		return themes.map( theme => {
			const vars = $eve_palette_theme_vars( theme )
			const names = Object.keys( vars ).sort()
			const body = names.map( name => `\t${ name }: ${ vars[ name ] };` ).join( '\n' )
			return `${ theme_selectors( theme ) } {\n${ body }\n}`
		} ).join( '\n\n' )

	}

	$mol_style_attach( 'eve/palette/theme.css', $eve_palette_theme_css() )

}
