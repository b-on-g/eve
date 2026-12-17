namespace $ {

	$eve_testing_props_suite( $eve_button_inline, {
		samples: {
			'label': 'More',
			'colors': 'primary',
			'variant': 'ghost',
			'size': 's',
			'enabled': false,
			'interactive': false,
			'status': [],
		},
	} )

	$mol_test( {

		'button_inline: compact ghost preset'( $ ) {
			const view = $eve_testing_make( $eve_button_inline, $, { label: ()=> 'More' } )
			$mol_assert_equal( view.variant(), 'ghost' )
			$mol_assert_equal( view.colors(), 'primary' )
			$mol_assert_equal( view.size(), 's' )
		},

	} )

}
