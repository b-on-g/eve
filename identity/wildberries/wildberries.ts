namespace $ {

	/**
	 * Идентика Wildberries: осознанно МЕНЬШЕ стилей, чем в других паках.
	 * Роли схлопываются many-to-one (subheading → тот же wb_title, что и
	 * heading; hint/error/caption/badge → общий wb_caption) — это законный
	 * режим контракта: иерархия бренда «сплющивается», но ничего не падает.
	 * У сегментированных контролей WB свой агрегат — переопределяем
	 * компонент целиком, через свой ключ реестра поверхностей.
	 */
	export const $eve_identity_wildberries = $eve_identity_define( {

		name: 'wildberries',
		title: 'Wildberries',

		themes: [ 'wb_dark', 'wb_light' ],
		theme_default: 'wb_light',

		text_styles: {
			wb_title: { size: 1.25, line: 1.2, weight: 700, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
			wb_label: { size: 1, line: 1.4, weight: 600, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
			wb_text: { size: 1, line: 1.5, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
			wb_text_small: { size: 0.875, line: 1.45, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
			wb_caption: { size: 0.75, line: 1.3, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
		},

		text_roles: {
			heading: 'wb_title',
			subheading: 'wb_title',
			body: 'wb_text',
			caption: 'wb_caption',
			button_label: 'wb_label',
			link_text: 'wb_text',
			field_label: 'wb_label',
			field_hint: 'wb_caption',
			field_error: 'wb_caption',
			input_text: 'wb_text_small',
			chip_label: 'wb_text_small',
			badge_text: 'wb_caption',
			tab_label: 'wb_label',
			menu_item: 'wb_text',
			option_text: 'wb_text_small',
		},

		surfaces: {
			page: { color: 'low', variant: 'solid' },
			card: { color: 'lowest', variant: 'solid' },
			wb_substrate: { color: 'low', variant: 'solid' },
			wb_plate: { color: 'primary', variant: 'soft' },
		},

		components: {
			segmented: {
				substrate: { surface: 'wb_substrate', text: null },
				option: { surface: { color: 'primary', variant: 'text' }, text: 'option_text' },
				plate: { surface: 'wb_plate', text: null },
			},
		},

	} )

	$mol_style_attach(
		'eve/identity/wildberries/text.css',
		$eve_identity_text_styles_css( $eve_identity_wildberries.text_styles )
	)

}
