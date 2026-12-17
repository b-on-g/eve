namespace $ {

	$eve_testing_conformance( $eve_text, {
		attr: {
			'role': null,
		},
		channels: {
			'colors': 'medium',
			'text_variant': 'headingXl',
			'text_align': 'end',
			'font_weight_override': 'bold',
			'variable_font': true,
			'content': 'hello',
		},
	} )

	$eve_testing_props_suite( $eve_text, {
		samples: {
			'colors': 'danger',
			'text_align': 'center',
			'font_weight_override': 'bold',
			'content': 'sample text',
			'modifiers': [ 'underline', 'strikethrough' ],
		},
	} )

	$mol_test( {

		'text: modifiers render into style'( $ ) {
			const view = $eve_testing_make( $eve_text, $ )
			$eve_testing_channel( view, 'modifiers' )( [ 'underline' ] )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )
		},

		'text: content renders as body text'( $ ) {
			const view = $eve_testing_make( $eve_text, $ )
			$eve_testing_channel( view, 'content' )( 'The quick brown fox' )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.textContent?.includes( 'The quick brown fox' ), true )
		},

	} )

}
