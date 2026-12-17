namespace $ {

	$eve_testing_props_suite( $eve_surface, {
		samples: {
			'colors': 'danger',
			'variant': 'outline',
			'interactive': true,
			'size': 's',
			'state': 'hovered',
		},
	} )

	$eve_testing_conformance( $eve_surface, {
		attr: {
			'role': null,
		},
		channels: {
			'colors': 'danger',
			'variant': 'outline',
			'interactive': true,
			'size': 's',
			'state': 'hovered',
		},
	} )

	$mol_test( {

		'surface: palette channels map into prefixed attributes'( $ ) {
			const view = $eve_testing_make( $eve_surface, $ )
			$eve_testing_channel( view, 'colors' )( 'success' )
			$eve_testing_channel( view, 'variant' )( 'soft' )
			$eve_testing_channel( view, 'size' )( 'm' )
			$eve_testing_channel( view, 'state' )( 'pressed' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_surface_color' ), 'success' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_surface_variant' ), 'soft' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_surface_size' ), 'm' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_surface_state' ), 'pressed' )
		},

		'surface: variant defaults to solid while others stay unspecified'( $ ) {
			const view = $eve_testing_make( $eve_surface, $ )
			$eve_testing_dom( view )
			$mol_assert_equal( view.variant(), 'solid' )
			$mol_assert_equal( view.colors(), undefined )
			$mol_assert_equal( view.interactive(), undefined )
			$mol_assert_equal( view.size(), undefined )
			$mol_assert_equal( view.state(), undefined )
		},

	} )

}
