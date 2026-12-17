namespace $ {

	$eve_testing_props_suite( $eve_tab_panel, {
		samples: {
			'label_id': 'tab/home',
			'content': [],
		},
	} )

	$eve_testing_conformance( $eve_tab_panel, {
		role: 'tabpanel',
		attr: {
			'role': 'tabpanel',
			'tabindex': '0',
			'aria-labelledby': null,
		},
		channels: {
			'label_id': 'tab/home',
		},
	} )

	$mol_test( {

		'tab_panel: labelled by the tab and hosting its content'( $ ) {
			const view = $eve_testing_make( $eve_tab_panel, $, {
				label_id: ()=> 'tab/home',
				content: ()=> [ 'Body' ],
			} )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-labelledby' ), 'tab/home' )
			$mol_assert_equal( node.textContent, 'Body' )
		},

		'tab_panel: empty label link is not rendered'( $ ) {
			const view = $eve_testing_make( $eve_tab_panel, $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-labelledby' ), null )
		},

	} )

}
