namespace $ {

	$eve_testing_props_suite( $eve_link, {
		samples: {
			'colors': 'danger',
			'content': 'click me',
			'modifiers': [ 'underline' ],
		},
	} )

	$mol_test( {

		'link: extends text semantics'( $ ) {
			const view = $eve_testing_make( $eve_link, $ )
			$mol_assert_equal( view instanceof $eve_text, true )
			$eve_testing_dom( view )
		},

	} )

}
