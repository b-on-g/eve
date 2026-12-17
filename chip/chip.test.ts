namespace $ {

	$eve_testing_props_suite( $eve_chip, {
		samples: {
			'label': 'Tag',
			'remove_hint': 'Remove tag',
			'colors': 'low',
			'variant': 'soft',
			'size': 's',
		},
	} )

	$mol_test( {

		'chip: label renders inside the group'( $ ) {
			const view = $eve_testing_make( $eve_chip, $, { label: ()=> 'Tag' } )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( view.label(), 'Tag' )
			$mol_assert_equal( node.textContent?.includes( 'Tag' ), true )
		},

	} )

}
