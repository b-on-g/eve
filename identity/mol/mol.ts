namespace $ {

	/**
	 * Идентика $mol: классическая шкала eve bodyXs..heading3xl.
	 * Набор стилей = той, что был в стоке до идентик; роли сводятся
	 * many-to-one. Агрегатов у «немодного» $mol нет — components не
	 * переопределены, действует мнение unstyled-ядра (segmented и т.п.).
	 */
	export const $eve_identity_mol = $eve_identity_define( {

		name: 'mol',
		title: '$mol classic',

		themes: [ 'mol_dark', 'mol_light' ],
		theme_default: 'mol_light',

		text_styles: {
			heading3xl: { size: 1.875, line: 1.2, weight: 700 },
			heading2xl: { size: 1.5, line: 1.25, weight: 700 },
			headingXl: { size: 1.25, line: 1.3, weight: 700 },
			headingLg: { size: 1.125, line: 1.3, weight: 700 },
			headingMd: { size: 1, line: 1.3, weight: 600 },
			headingSm: { size: 0.875, line: 1.25, weight: 600 },
			headingXs: { size: 0.75, line: 1.25, weight: 600 },
			bodyLg: { size: 1, line: 1.5, weight: 400 },
			bodyMd: { size: 0.875, line: 1.5, weight: 400 },
			bodySm: { size: 0.75, line: 1.45, weight: 400 },
			bodyXs: { size: 0.6875, line: 1.4, weight: 400 },
		},

		text_roles: {
			heading: 'headingXl',
			subheading: 'headingMd',
			body: 'bodyMd',
			caption: 'bodySm',
			button_label: 'bodyMd',
			link_text: 'bodyMd',
			field_label: 'bodyMd',
			field_hint: 'bodySm',
			field_error: 'bodySm',
			input_text: 'bodyMd',
			chip_label: 'bodySm',
			badge_text: 'bodyXs',
			tab_label: 'bodyMd',
			menu_item: 'bodyMd',
			option_text: 'bodyMd',
		},

		surfaces: {
			page: { color: 'low', variant: 'solid' },
			card: { color: 'lowest', variant: 'solid' },
			plate: { color: 'primary', variant: 'solid' },
		},

	} )

	$mol_style_attach(
		'eve/identity/mol/text.css',
		$eve_identity_text_styles_css( $eve_identity_mol.text_styles )
	)

	// Мол-идентика — идентика по умолчанию бандла: сток живёт без явной
	// активации (юнит-тесты, изолированные демо). Точка входа приложения
	// закрепляет свою через $eve_identity_ensure до первого рендера.
	$eve_identity_default( $eve_identity_mol )

}
