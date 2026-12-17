namespace $.$$ {

	const { rem } = $mol_style_unit

	/**
	 * Unstyled-ядро текста: структура и потребление фиксированных переменных
	 * --eve_text_{size,line,wght,font}. Значения переменных прикладывает
	 * styled-слой идентики (правила `[eve_text_variant="..."]` из паков).
	 */
	const w_defaults = {
		fontSize: 'var(--eve_text_size, 0.875rem)',
		lineHeight: 'var(--eve_text_line, 1.5)',
		fontWeight: 'var(--eve_text_wght, 400)',
		fontFamily: 'var(--eve_text_font, inherit)',
	} as const

	$mol_style_define( $eve_text, {
		margin: 0,

		Body: {
			margin: 0,
			display: 'block',
			... w_defaults,
		},

		'@': {
			eve_text_align: {
				start: { textAlign: 'start' },
				center: { textAlign: 'center' },
				end: { textAlign: 'end' },
				justify: { textAlign: 'justify' },
			},

			eve_text_font_weight: {
				regular: { Body: { fontWeight: '400', '--eve_text_wght': '400' } },
				medium: { Body: { fontWeight: '500', '--eve_text_wght': '500' } },
				semibold: { Body: { fontWeight: '600', '--eve_text_wght': '600' } },
				bold: { Body: { fontWeight: '700', '--eve_text_wght': '700' } },
			},

			/* After variant / weight: do not mix `font-weight` with `font-variation-settings` (Safari). */
			eve_text_variable: {
				true: {
					Body: {
						fontWeight: 'normal',
						fontVariationSettings: '"wght" var(--eve_text_wght)',
					},
				},
			},
		},
	} )

	/* MO `.mo-typography_variable`: Safari + variable fonts (not typed in $mol_style_define). */
	$mol_style_attach( 'eve/text/text.variable.css', `[eve_text_variable] [mol_text] {
	-webkit-font-smoothing: antialiased;
	text-rendering: geometricPrecision;
}
` )

	$mol_style_attach( 'eve/text/text.modifiers.css', `[eve_text_modifiers~="uppercase"] [mol_text] {
	text-transform: uppercase;
}
[eve_text_modifiers~="underline"]:not([eve_text_modifiers~="strikethrough"]) [mol_text] {
	text-decoration: underline;
	text-underline-offset: ${ rem( 0.125 ) };
}
[eve_text_modifiers~="strikethrough"]:not([eve_text_modifiers~="underline"]) [mol_text] {
	text-decoration: line-through;
}
[eve_text_modifiers~="underline"][eve_text_modifiers~="strikethrough"] [mol_text] {
	text-decoration: underline line-through;
	text-underline-offset: ${ rem( 0.125 ) };
}
` )

}
