namespace $ {

	$eve_testing_props_suite( $eve_segmented_option, {
		samples: {
			'label': 'Option',
			'selected': true,
		},
	} )

	$mol_test( {

		'segmented_option: selected mirrors into radio semantics'( $ ) {
			const view = $eve_testing_make( $eve_segmented_option, $, {
				label: ()=> 'Option',
				selected: ()=> true,
			} )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.getAttribute( 'aria-checked' ), 'true' )
			$mol_assert_equal( node.getAttribute( 'eve_selected' ), 'true' )
			$mol_assert_equal( node.getAttribute( 'role' ), 'radio' )
			// role=radio не несёт aria-selected (строгий a11y-линт)
			$mol_assert_equal( node.getAttribute( 'aria-selected' ), null )
		},

		'segmented_option: unchecked option stays in the group'( $ ) {
			const view = $eve_testing_make( $eve_segmented_option, $, {
				label: ()=> 'Option',
				selected: ()=> false,
			} )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.getAttribute( 'aria-checked' ), 'false' )
			$mol_assert_equal( node.getAttribute( 'eve_selected' ), null )
			$mol_assert_equal( node.getAttribute( 'role' ), 'radio' )
		},

	} )

}
