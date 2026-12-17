namespace $.$$ {

	/**
	 * Каркас страницы-каталога на поверхностях и токенах Eve: фон меню — уровень
	 * поверхности, текст — наши текстовые токены, граница вокруг меню — отмывка
	 * роли вместо мол-овской линии.
	 */
	$mol_style_define( $eve_app_page_sb_catalog, {

		// Разделители разворотов книги (мол-овские полосы-специи) красим в свои тона
		'--mol_theme_special': var_token( $eve_surface_get_token_surface( 'primary', 'ghost', 'text', 'enabled' ) ),

		Menu: {
			background: {
				color: $eve_surface_get_token_surface_level_var( 'low' ) as any,
			},
			color: var_token( $eve_surface_get_token_surface( 'medium', 'text', 'text', 'enabled' ) ) as any,
			boxShadow: `inset -1px 0 0 ${ var_token( $eve_surface_get_token_surface( 'medium', 'soft', 'bg', 'enabled' ) ) }`,

			Body: {
				background: {
					color: $eve_surface_get_token_surface_level_var( 'low' ) as any,
				},
				boxShadow: 'none',
				color: 'inherit',
			},

			Body_content: {
				color: 'inherit',
			},

			Foot: {
				background: {
					color: 'transparent',
				},
				boxShadow: 'none',
			},
		},

	} )

}
