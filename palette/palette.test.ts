namespace $ {

	/** Разбор строки цвета вида oklch(L% C Hdeg / a) */
	function $eve_palette_color_from_css( val: string ) {

		const match = /^oklch\(([\d.-]+)% ([\d.-]+) ([\d.-]+)deg(?: \/ ([\d.-]+))?\)$/.exec( val )

		if( !match ) return null

		return {
			l: Number( match[ 1 ] ) / 100,
			c: Number( match[ 2 ] ),
			h: Number( match[ 3 ] ),
			a: match[ 4 ] === undefined ? 1 : Number( match[ 4 ] ),
		}
	}

	/** Имя токена с нарушением AA по своей оси, либо пустая строка */
	function $eve_palette_theme_violation( theme: $eve_palette_theme ): string {

		const vars = $eve_palette_theme_vars( theme )
		const back = $eve_palette_color_from_css( vars[ '--eve_surface_back' ] )
		if( !back ) return '--eve_surface_back не распознан'

		const back_rgb = $eve_palette_oklch_rgb( back )

		for( const color of $eve_palette_colors ) {
			for( const variant of $eve_palette_variants ) {
				// disabled осознанно приглушён и держится вне AA-гейта
				for( const state of $eve_palette_states ) {
					if( state === 'disabled' ) continue

					const text_name = $eve_palette_token( color, variant, 'text', state )
					const bg_name = $eve_palette_token( color, variant, 'bg', state )

					const text = $eve_palette_color_from_css( vars[ text_name ] )
					const bg = $eve_palette_color_from_css( vars[ bg_name ] )
					if( !text ) return text_name

					const bg_rgb = !bg || bg.a === 0
						? back_rgb
						: bg.a >= 1
							? $eve_palette_oklch_rgb( bg )
							: $eve_palette_over( { ... $eve_palette_oklch_rgb( bg ), a: bg.a }, back_rgb )

					const ratio = $eve_palette_contrast( $eve_palette_oklch_rgb( text ), bg_rgb )
					if( ratio < 4.5 ) return `${ theme.name }:${ text_name } = ${ $eve_palette_round( ratio, 2 ) }`
				}
			}
		}

		return ''
	}

	$mol_test( {

		'палитра: обратный переход OKLCH -> sRGB -> OKLCH не теряет цвет'( $ ) {

			for( const col of [
				{ l: 1, c: 0, h: 0 },
				{ l: 0, c: 0, h: 0 },
				{ l: 0.5, c: 0, h: 0 },
				{ l: 0.55, c: 0.2, h: 27 },
				{ l: 0.7, c: 0.15, h: 152 },
				{ l: 0.45, c: 0.12, h: 245 },
			] as const ) {

				const back = $eve_palette_rgb_oklch( $eve_palette_oklch_rgb( col ) )

				$mol_assert_ok( Math.abs( back.l - col.l ) < 0.001 )
				$mol_assert_ok( Math.abs( back.c - col.c ) < 0.001 )
			}
		},

		'палитра: белый и чёрный дают контраст 21, пара чернил читаема'( $ ) {

			const pure = $eve_palette_contrast(
				{ r: 1, g: 1, b: 1, a: 1 },
				{ r: 0, g: 0, b: 0, a: 1 },
			)

			$mol_assert_ok( Math.abs( pure - 21 ) < 0.1 )

			const pair = $eve_palette_contrast(
				$eve_palette_oklch_rgb( $eve_palette_ink_light ),
				$eve_palette_oklch_rgb( $eve_palette_ink_dark ),
			)

			$mol_assert_ok( pair >= 12 )
		},

		'палитра: клиппинг оставляет тон и светлоту и укладывается в охват'( $ ) {

			const col = { l: 0.55, c: 0.5, h: 250 }
			const clipped = $eve_palette_clip( col )

			$mol_assert_ok( $eve_palette_in_gamut( $eve_palette_oklch_rgb( clipped ) ) )
			$mol_assert_ok( Math.abs( clipped.l - col.l ) < 0.001 )
			$mol_assert_ok( Math.abs( $eve_palette_hue_norm( clipped.h - col.h ) ) < 0.5 )
			$mol_assert_ok( clipped.c < col.c )
		},

		'палитра: растяжка монотонна по светлоте'( $ ) {

			const ramp = $eve_palette_ramp( 265, 1 )
			let prev = 1

			for( const key of $eve_palette_step_names ) {
				const col = ramp[ key ]
				$mol_assert_ok( col.l < prev )
				$mol_assert_ok( $eve_palette_in_gamut( $eve_palette_oklch_rgb( col ) ) )
				prev = col.l
			}
		},

		'палитра: чернила выбираются по контрасту с заливкой'( $ ) {

			const light_bg = $eve_palette_oklch_rgb( { l: 0.95, c: 0.02, h: 265 } )
			const dark_bg = $eve_palette_oklch_rgb( { l: 0.25, c: 0.05, h: 265 } )

			$mol_assert_equal( $eve_palette_readable_on( light_bg ), $eve_palette_ink_dark )
			$mol_assert_equal( $eve_palette_readable_on( dark_bg ), $eve_palette_ink_light )
		},

		'тема: полный набор токенов цветов'( $ ) {

			const vars = $eve_palette_theme_vars( $eve_palette_theme_dark )
			const missing: string[] = []

			for( const color of $eve_palette_colors ) {
				for( const variant of $eve_palette_variants ) {
					for( const part of $eve_palette_parts ) {
						for( const state of $eve_palette_states ) {
							const name = $eve_palette_token( color, variant, part, state )
							if( !vars[ name ] ) missing.push( name )
						}
					}
				}
			}

			$mol_assert_equal( missing.join( ',' ), '' )
		},

		'тема: состояние selected у каждого варианта и каждого цвета'( $ ) {

			const vars = $eve_palette_theme_vars( $eve_palette_theme_dark )
			const missing: string[] = []

			for( const color of $eve_palette_colors ) {
				for( const variant of $eve_palette_variants ) {
					for( const part of $eve_palette_parts ) {
						const name = $eve_palette_token( color, variant, part, 'selected' )
						if( !vars[ name ] ) missing.push( name )
					}
				}
			}

			$mol_assert_equal( missing.join( ',' ), '' )

			for( const color of $eve_palette_colors ) {

				// Выбранность держит заливку роли: solid и soft не прозрачны
				$mol_assert_ok( vars[ $eve_palette_token( color, 'solid', 'bg', 'selected' ) ] !== 'transparent' )
				$mol_assert_ok( vars[ $eve_palette_token( color, 'soft', 'bg', 'selected' ) ] !== 'transparent' )

				// Ghost и outline получают устойчивую отмывку
				$mol_assert_ok( vars[ $eve_palette_token( color, 'ghost', 'bg', 'selected' ) ] !== 'transparent' )
				$mol_assert_ok( vars[ $eve_palette_token( color, 'outline', 'bg', 'selected' ) ] !== 'transparent' )

				// Обводка outline у выбранности усилена плотным тоном роли
				$mol_assert_ok( vars[ $eve_palette_token( color, 'outline', 'border', 'selected' ) ] !== 'transparent' )

				// Текстовый вариант остаётся без подложки в любом состоянии
				$mol_assert_equal( vars[ $eve_palette_token( color, 'text', 'bg', 'selected' ) ], 'transparent' )
			}
		},

		'тема: размеры и радиусы присутствуют'( $ ) {

			const vars = $eve_palette_theme_vars( $eve_palette_theme_dark )

			for( const size of [ 'xs', 's', 'm', 'l', 'xl' ] ) {
				$mol_assert_ok( Boolean( vars[ $eve_palette_token_size( size, 'height' ) ] ) )
				$mol_assert_ok( Boolean( vars[ $eve_palette_token_size( size, 'padding' ) ] ) )
				$mol_assert_ok( Boolean( vars[ $eve_palette_token_size( size, 'font' ) ] ) )
				$mol_assert_ok( Boolean( vars[ $eve_palette_token_radius( size ) ] ) )
			}

			$mol_assert_ok( Boolean( vars[ '--eve_surface_border_width' ] ) )
			$mol_assert_ok( Boolean( vars[ '--eve_surface_transition_duration' ] ) )
		},

		'тема: контраст текста не ниже AA во всех темах'( $ ) {

			for( const theme of $eve_palette_theme_presets ) {
				$mol_assert_equal( $eve_palette_theme_violation( theme ), '' )
			}
		},

		'тема: пресеты именованы и переключаются атрибутом'( $ ) {

			const css = $eve_palette_theme_css()

			for( const theme of $eve_palette_theme_presets ) {
				$mol_assert_ok( theme.names.length > 0 )
				$mol_assert_ok( theme.title.length > 0 )
				for( const name of theme.names ) {
					$mol_assert_ok( css.indexOf( `[mol_theme="${ name }"]` ) >= 0 )
				}
			}
		},

		'тема: CSS генерируется и содержит обе темы'( $ ) {

			const css = $eve_palette_theme_css()

			$mol_assert_ok( css.indexOf( ':root' ) >= 0 )
			$mol_assert_ok( css.indexOf( '$mol_theme_light' ) >= 0 )
			$mol_assert_ok( css.indexOf( '--eve_surface_primary_solid_bg_enabled' ) >= 0 )
		},

	} )

}
