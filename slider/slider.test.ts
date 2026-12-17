namespace $ {

	$eve_testing_props_suite( $eve_slider, {
		samples: {
			'label': 'Volume',
			'min': 10,
			'max': 50,
			'step': 5,
			'value': 25,
			'direction': 'column',
			'gap': '0.5rem',
		},
	} )

	$mol_test( {

		'slider: value clamps between min and max'( $ ) {
			const view = $eve_testing_make( $eve_slider, $, { min: ()=> 10, max: ()=> 50, step: ()=> 5 } )
			$eve_testing_channel( view, 'value' )( 25 )
			$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 25 )
			$eve_testing_channel( view, 'value' )( 500 )
			$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 50 )
			$eve_testing_channel( view, 'value' )( -1 )
			$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 10 )
		},

		'slider: range input reflects value bounds'( $ ) {
			const view = $eve_testing_make( $eve_slider, $, { min: ()=> 10, max: ()=> 50, step: ()=> 5 } )
			$eve_testing_channel( view, 'value' )( 25 )
			const node = $eve_testing_dom( view )
			const input = node.querySelector( 'input' )
			$mol_assert_equal( input?.getAttribute( 'min' ), '10' )
			$mol_assert_equal( input?.getAttribute( 'max' ), '50' )
			$mol_assert_equal( input?.getAttribute( 'step' ), '5' )
		},

	} )

}
