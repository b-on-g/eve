namespace $ {

	$eve_testing_props_suite( $eve_card, {
		samples: {
			'content': [ 'Card body text' ],
			'direction': 'column',
			'colors': 'low',
		},
	} )

	$mol_test( {

		'card: title and content render together'( $ ) {
			const view = $eve_testing_make( $eve_card, $, {
				title: ()=> 'Card title',
				content: ()=> [ 'Card body text' ],
			} )
			const node = $eve_testing_dom( view )
			const text = node.textContent ?? ''
			$mol_assert_equal( text.includes( 'Card title' ), true )
			$mol_assert_equal( text.includes( 'Card body text' ), true )
		},

	} )

}
