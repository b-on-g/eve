namespace $ {

	$eve_testing_props_suite( $eve_empty, {
		samples: {
			'description': 'No items yet',
			'action': [ 'Retry' ],
			'direction': 'column',
			'align_items': 'center',
			'justify_content': 'center',
			'gap': '1rem',
			'colors': 'low',
			'variant': 'ghost',
		},
	} )

	$eve_testing_conformance( $eve_empty, {
		role: 'region',
		attr: {
			'role': 'region',
		},
	} )

	$mol_test( {

		'empty: region is labelled by its title'( $ ) {
			const view = $eve_testing_make( $eve_empty, $, { title: ()=> 'Saved drafts' } )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-label' ), 'Saved drafts' )
		},

		'empty: description and actions render below the title'( $ ) {
			const view = $eve_testing_make( $eve_empty, $, {
				title: ()=> 'Nothing here',
				description: ()=> 'Try another filter',
				action: ()=> [ 'Reset' ],
			} )
			const node = $eve_testing_dom( view )
			const text = node.textContent ?? ''
			$mol_assert_equal( text.includes( 'Nothing here' ), true )
			$mol_assert_equal( text.includes( 'Try another filter' ), true )
			$mol_assert_equal( text.includes( 'Reset' ), true )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )
		},

	} )

}
