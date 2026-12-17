namespace $ {

	$eve_testing_props_suite( $eve_flex, {
		samples: {
			'colors': 'low',
			'variant': 'ghost',
			'direction': 'column',
			'justify_content': 'center',
			'align_items': 'center',
			'wrap': 'wrap',
			'gap': '0.5rem',
		},
	} )

	$eve_testing_conformance( $eve_flex, {
		attr: {
			'role': null,
		},
	} )

	$mol_test( {

		'flex: layout channels map into prefixed attributes'( $ ) {
			const view = $eve_testing_make( $eve_flex, $ )
			$eve_testing_channel( view, 'direction' )( 'row-reverse' )
			$eve_testing_channel( view, 'justify_content' )( 'space-between' )
			$eve_testing_channel( view, 'align_items' )( 'flex-end' )
			$eve_testing_channel( view, 'wrap' )( 'wrap-reverse' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_flex_direction' ), 'row-reverse' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_flex_justify_content' ), 'space-between' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_flex_align_items' ), 'flex-end' )
			$mol_assert_equal( $eve_testing_attr( view, 'eve_flex_wrap' ), 'wrap-reverse' )
		},

		'flex: gap flows into style channel'( $ ) {
			const view = $eve_testing_make( $eve_flex, $ )
			$eve_testing_channel( view, 'gap' )( '2px' )
			$eve_testing_dom( view )
			$mol_assert_equal( ( view.style() as Record< string, string > )[ 'gap' ], '2px' )
		},

		'flex: layout defaults'( $ ) {
			const view = $eve_testing_make( $eve_flex, $ )
			$eve_testing_dom( view )
			$mol_assert_equal( view.direction(), 'row' )
			$mol_assert_equal( view.justify_content(), 'flex-start' )
			$mol_assert_equal( view.align_items(), 'stretch' )
			$mol_assert_equal( view.wrap(), 'nowrap' )
		},

	} )

}
