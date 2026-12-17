namespace $ {

	// Ключевые слоты `spread_title( id )` / `option_selected( id )` без ключа
	// не читаются ($mol_mem_key требует id) — гоняются с probe-ключом.
	$eve_testing_props_suite( $eve_tab_container, {
		handlers: [
			'option_click',
			'option_selected',
			'spread_title',
		],
		samples: {
			'option_click': 'probe',
			'option_selected': 'probe',
			'spread_title': 'probe',
			'value': 'code',
		},
	} )

	$mol_test( {

		'tab_container: content follows the value channel'( $ ) {
			const view = $eve_testing_make( $eve_tab_container, $, {
				spreads: ()=> ({ code: new $mol_view(), props: new $mol_view() } ),
			} )
			$eve_testing_channel( view, 'value' )( 'props' )
			$mol_assert_equal(
				( view as unknown as { spread_ids(): readonly string[] } ).spread_ids(),
				[ 'code', 'props' ],
			)
			$mol_assert_equal( view.content().length, 1 )
		},

		'tab_container: panel and tabs are linked both ways'( $ ) {
			const view = $eve_testing_make( $eve_tab_container, $, {
				spreads: ()=> ({ code: new $mol_view(), props: new $mol_view() } ),
			} )
			$eve_testing_channel( view, 'value' )( 'code' )

			// Панель ссылается на активный язычок
			$mol_assert_equal( view.tab_label_id(), view.Tabs().option_dom_id( 'code' ) )

			// Язычки ссылаются на панель
			const panel_id = view.Content().dom_id()
			$mol_assert_equal( view.Tabs().option_controls( 'code' ), panel_id )
			$mol_assert_equal( view.Tabs().option_controls( 'props' ), panel_id )

			// Атрибуты связи видны в DOM
			const panel = view.Content()
			$eve_testing_dom( panel )
			$mol_assert_equal( $eve_testing_attr( panel, 'aria-labelledby' ), view.Tabs().option_dom_id( 'code' ) )
			$mol_assert_equal( $eve_testing_attr( panel, 'role' ), 'tabpanel' )
		},

	} )

}
