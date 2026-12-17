namespace $ {

	/**
	 * Идентика Vercel Geist: контрастная шкала дисплей/хединг + мелкие
	 * label-стили, гарнитура Geist. Имена стилей локальны бренду (ge_*),
	 * роли маппятся в собственные ступени Geist.
	 */
	export const $eve_identity_geist = $eve_identity_define( {

		name: 'geist',
		title: 'Vercel Geist',

		themes: [ 'geist_dark', 'geist_light' ],
		theme_default: 'geist_light',

		text_styles: {
			ge_display: { size: 2.5, line: 1.1, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_heading1: { size: 2, line: 1.15, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_heading2: { size: 1.5, line: 1.2, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_heading3: { size: 1.25, line: 1.3, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_body1: { size: 1, line: 1.5, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_body2: { size: 0.875, line: 1.45, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_label1: { size: 1, line: 1.5, weight: 500, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_label2: { size: 0.875, line: 1.3, weight: 500, font: 'Geist, Inter, system-ui, sans-serif' },
			ge_caption: { size: 0.75, line: 1.35, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
		},

		text_roles: {
			heading: 'ge_heading1',
			subheading: 'ge_heading3',
			body: 'ge_body2',
			caption: 'ge_caption',
			button_label: 'ge_label2',
			link_text: 'ge_body2',
			field_label: 'ge_label2',
			field_hint: 'ge_caption',
			field_error: 'ge_caption',
			input_text: 'ge_body2',
			chip_label: 'ge_label2',
			badge_text: 'ge_caption',
			tab_label: 'ge_label2',
			menu_item: 'ge_body2',
			option_text: 'ge_body2',
		},

		surfaces: {
			page: { color: 'low', variant: 'solid' },
			card: { color: 'lowest', variant: 'solid' },
			plate: { color: 'primary', variant: 'solid' },
		},

	} )

	$mol_style_attach(
		'eve/identity/geist/text.css',
		$eve_identity_text_styles_css( $eve_identity_geist.text_styles )
	)

}
