namespace $ {

	// Контракт идентики: строгость (fail-fast, без молчаливых фолбэков),
	// many-to-one маппинг ролей, изоляция сессии и компонентные биндинги.

	function with_identity( pack: $eve_identity_pack, body: ()=> void ) {
		$eve_identity_reset()
		try {
			$eve_identity_ensure( pack )
			body()
		} finally {
			$eve_identity_reset()
		}
	}

	/** Ловец fail-fast падений идентики: строго класс $eve_identity_failure. */
	function identity_fail( handler: ()=> any ) {
		try {
			handler()
		} catch( error: any ) {
			$mol_assert_ok( error instanceof $eve_identity_failure )
			return
		}
		$mol_fail( new Error( 'Expected $eve_identity_failure' ) )
	}

	$mol_test( {

		'identity: role resolves to brand text style'( $ ) {
			with_identity( $eve_identity_mol, ()=> {
				const { name, style } = $eve_identity_text_style( 'heading' )
				$mol_assert_equal( name, 'headingXl' )
				$mol_assert_equal( style.size, 1.25 )
			} )
		},

		'identity: many-to-one mapping flattens brand hierarchy'( $ ) {
			with_identity( $eve_identity_wildberries, ()=> {
				// Несколько ролей — один стиль бренда: это законный режим.
				$mol_assert_equal( $eve_identity_text_style( 'heading' ).name, 'wb_title' )
				$mol_assert_equal( $eve_identity_text_style( 'subheading' ).name, 'wb_title' )
				$mol_assert_equal( $eve_identity_text_style( 'caption' ).name, 'wb_caption' )
				$mol_assert_equal( $eve_identity_text_style( 'field_hint' ).name, 'wb_caption' )
				$mol_assert_equal( $eve_identity_text_style( 'field_error' ).name, 'wb_caption' )
			} )
		},

		'identity: uncovered role fails fast instead of fallback'( $ ) {
			const sparse = $eve_identity_define( {
				name: 'sparse',
				title: 'Sparse brand',
				themes: [],
				theme_default: '',
				text_styles: {
					only: { size: 1, line: 1.5, weight: 400 },
				},
				text_roles: {
					heading: 'only',
					subheading: 'only',
					body: 'only',
					caption: 'only',
					button_label: 'only',
					link_text: 'only',
					field_label: 'only',
					field_hint: 'only',
					field_error: 'only',
					input_text: 'only',
					chip_label: 'only',
					badge_text: null,
					tab_label: 'only',
					menu_item: 'only',
					option_text: 'only',
				},
				surfaces: {},
			} )

			with_identity( sparse, ()=> {
				$mol_assert_equal( $eve_identity_text_style( 'body' ).name, 'only' )
				identity_fail( ()=> $eve_identity_text_style( 'badge_text' ) )
			} )
		},

		'identity: foreign or unknown style name fails fast'( $ ) {
			with_identity( $eve_identity_wildberries, ()=> {
				$mol_assert_equal( $eve_identity_text_style_by_name( 'wb_title' ).size, 1.25 )
				// Стиль другой идентики (headingXl — $mol) и несуществующий — падение.
				identity_fail( ()=> $eve_identity_text_style_by_name( 'headingXl' ) )
				identity_fail( ()=> $eve_identity_text_style_by_name( 'ge_body2' ) )
			} )
		},

		'identity: theme assert admits only own themes'( $ ) {
			with_identity( $eve_identity_geist, ()=> {
				$mol_assert_equal( [ ...$eve_identity_theme_names() ].join(), 'geist_dark,geist_light' )
				$eve_identity_theme_assert( 'geist_dark' )
				identity_fail( ()=> $eve_identity_theme_assert( 'mol_light' ) )
				identity_fail( ()=> $eve_identity_theme_assert( 'wb_dark' ) )
			} )
		},

		'identity: surface registry resolves keys and inline recipes'( $ ) {
			with_identity( $eve_identity_wildberries, ()=> {
				const surface = $eve_identity_surface_of( 'wb_plate' )
				$mol_assert_equal( surface.color, 'primary' )
				$mol_assert_equal( surface.variant, 'soft' )

				// Инлайн-рецептура проходит как есть, чужой ключ реестра — падение.
				const inline = { color: 'danger', variant: 'outline' } as const
				$mol_assert_equal( $eve_identity_surface_of( inline ), inline )
				identity_fail( ()=> $eve_identity_surface_of( 'card2' ) )
			} )
		},

		'identity: component bindings default in core, override per brand'( $ ) {
			// Мол без агрегатов — действует мнение unstyled-ядра.
			with_identity( $eve_identity_mol, ()=> {
				const plate = $eve_identity_part( 'segmented', 'plate' )
				$mol_assert_equal( plate.surface.color, 'primary' )
				$mol_assert_equal( plate.surface.variant, 'solid' )
			} )

			// WB перекрывает компонент целиком: своя подложка и своя плашка.
			with_identity( $eve_identity_wildberries, ()=> {
				const substrate = $eve_identity_part( 'segmented', 'substrate' )
				$mol_assert_equal( substrate.text, null )
				const plate = $eve_identity_part( 'segmented', 'plate' )
				$mol_assert_equal( plate.surface.variant, 'soft' )
				const option = $eve_identity_part( 'segmented', 'option' )
				$mol_assert_equal( option.text, 'option_text' )
			} )
		},

		'identity: session locks on first resolve, switch is a new session'( $ ) {
			$eve_identity_reset()
			try {
				// До закрепления переключение селектором допустимо.
				$eve_identity_ensure( $eve_identity_geist )
				$mol_assert_equal( $eve_identity_session_name(), 'geist' )
				$eve_identity_ensure( $eve_identity_mol )
				$mol_assert_equal( $eve_identity_session_name(), 'mol' )

				// Первый резолв закрепляет сессию.
				$eve_identity_active()
				identity_fail( ()=> $eve_identity_ensure( $eve_identity_wildberries ) )
				$mol_assert_equal( $eve_identity_session_name(), 'mol' )

				// Новая сессия — новый старт.
				$eve_identity_reset()
				$eve_identity_ensure( $eve_identity_wildberries )
				$mol_assert_equal( $eve_identity_session_name(), 'wildberries' )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity: every brand pack covers the used role profile'( $ ) {
			for( const pack of [ $eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries ] ) {
				$eve_identity_check_roles( pack, $eve_identity_book_roles )
			}
		},

		'identity: text styles css emits brand style rules'( $ ) {
			const css = $eve_identity_text_styles_css( {
				only: { size: 1, line: 1.5, weight: 400 },
				fancy: { size: 0.875, line: 1.3, weight: 500, font: 'Fancy, sans-serif' },
			} )
			$mol_assert_ok( css.includes( '[eve_text_variant="only"]' ) )
			$mol_assert_ok( css.includes( '--eve_text_size: 1rem' ) )
			$mol_assert_ok( css.includes( '[eve_text_variant="fancy"]' ) )
			$mol_assert_ok( css.includes( '--eve_text_font: Fancy, sans-serif' ) )
		},

	} )

}
