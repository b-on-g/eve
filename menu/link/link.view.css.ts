namespace $.$$ {

	const { px } = $mol_style_unit

	/** Покойный вид и состояния призрачной поверхности роли — токены палитры */
	const ghost = ( color: $eve_surface_color, state: $eve_surface_state_modifiers ): any => ( {
		background: {
			color: var_token( $eve_surface_get_token_surface( color, 'ghost', 'bg', state ) ),
		},
		color: var_token( $eve_surface_get_token_surface( color, 'ghost', 'text', state ) ),
	} )

	/** Роль пункта меню: ghost в покое, наведение и нажатие — состояния той же роли */
	const color_styles = ( color: $eve_surface_color ): any => ( {
		...ghost( color, 'enabled' ),
		':hover': ghost( color, 'hovered' ),
		':active': ghost( color, 'pressed' ),

		// Фокус видимый: кольцо цветом чернил роли поверх отмывки наведения
		':focus-visible': {
			...ghost( color, 'hovered' ),
			outline: {
				width: px( 2 ),
				style: 'solid',
				color: var_token( $eve_surface_get_token_surface( color, 'ghost', 'text', 'hovered' ) ),
			},
			outlineOffset: px( -2 ),
		},
	} )

	/** Геометрия пункта меню — в шкале размеров поверхностей */
	const size_styles = ( size: $eve_surface_size ): any => ( {
		minHeight: var_token( get_token_size( size, 'height' ) ),
		padding: [ 0, var_token( get_token_size( size, 'padding' ) ) ],
		borderRadius: var_token( get_token_radius( size ) ),
		fontSize: var_token( get_token_size( size, 'font' ) ),
	} )

	// TODO: подпись выбранного пункта переедет на состояние выбранности поверхности
	// (токены ..._ghost_*_selected); пока выбор остаётся на состояниях роли: отмывка
	// нажатия даёт усиленную подсветку, чернила наведения — усиленный текст
	const selected_styles = ( color: $eve_surface_color ): any => ( {
		...ghost( color, 'pressed' ),
		color: var_token( $eve_surface_get_token_surface( color, 'ghost', 'text', 'hovered' ) ),
	} )

	const colors_map = ( make: ( color: $eve_surface_color ) => any ): any => Object.fromEntries(
		$eve_surface.COLORS.map( color => [ color, make( color ) ] )
	)

	const sizes_map = ( make: ( size: $eve_surface_size ) => any ): any => Object.fromEntries(
		$eve_surface.SIZES.map( size => [ size, make( size ) ] )
	)

	// Правило выбора идёт последним и держит приоритет над наведением: нажатие
	// сильнее выбора, выбор устойчив к наведению
	const selected_rule = ( make: ( color: $eve_surface_color ) => any ) => ( {
		fontWeight: '600',
		'@': { eve_menu_link_color: colors_map( make ) },
	} )

	$mol_style_define( $eve_menu_link, {

		// Ссылка остаётся ссылкой, но её облик задают токены Eve, а не мол-овские цвета
		alignItems: 'center',
		textDecoration: 'none',
		transition: `all ${ var_token( get_token_surface_property( 'transition_duration' ) ) } ${ var_token( get_token_surface_property( 'transition_easing' ) ) }`,

		'@': {
			eve_menu_link_color: colors_map( color_styles ),
			eve_menu_link_size: sizes_map( size_styles ),
		},

		// Признак выбора общий для виджетов Eve, как в selection
		[ $eve_selection_attr ]: {
			true: {
				...selected_rule( selected_styles ),

				':hover': selected_rule( selected_styles ),
				':active': selected_rule( color => ghost( color, 'pressed' ) ),
			},
		},

	} )

}
