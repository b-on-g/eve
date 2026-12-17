namespace $.$$ {

	const { px } = $mol_style_unit

	/**
	 * Стилизация ядра — только по разрешённым атрибутам (decisions/ariakit §7):
	 * `[aria-disabled]`, `[data-focus-visible]`.
	 */
	$mol_style_define( $eve_focusable, {

		'[data-focus-visible]': {
			'true': {
				outline: '2px solid currentcolor',
				outlineOffset: px( -2 ),
			},
		},

		'[aria-disabled]': {
			'true': {
				opacity: 0.5,
				pointerEvents: 'none',
			},
		},

	} )

}
