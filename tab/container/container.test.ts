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

	} )

}
