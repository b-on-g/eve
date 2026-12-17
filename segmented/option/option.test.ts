namespace $ {

	$eve_testing_props_suite( $eve_segmented_option, {
		samples: {
			'label': 'Option',
			'selected': false,
		},
	} )

	$mol_test( {

		'segmented_option: selected mirrors into tab semantics'( $ ) {
			const view = $eve_testing_make( $eve_segmented_option, $, {
				label: ()=> 'Option',
				selected: ()=> true,
			} )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.getAttribute( 'aria-checked' ), 'true' )
			$mol_assert_equal( node.getAttribute( 'aria-selected' ), 'true' )
			$mol_assert_equal( node.getAttribute( 'eve_selected' ), 'true' )
			$mol_assert_equal( node.getAttribute( 'role' ), 'tab' )
		},

	} )

}
