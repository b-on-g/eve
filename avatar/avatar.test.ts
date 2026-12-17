namespace $ {

	$eve_testing_props_suite( $eve_avatar, {
		samples: {
			'name': 'Ann Lee',
			'uri': 'https://www.w3.org/assets/logos/w3c/w3c-no-bars.svg',
			'colors': 'medium',
			'variant': 'solid',
			'initials': 'AL',
			'size': 'm',
		},
	} )

	$eve_testing_conformance( $eve_avatar, {
		attr: {
			'role': 'img',
		},
	} )

	$mol_test( {

		'avatar: initials are built from name words'( $ ) {
			const view = $eve_testing_make( $eve_avatar, $, { name: ()=> 'Ann Lee' } )
			$mol_assert_equal( $eve_testing_channel( view, 'initials' )(), 'AL' )
			$mol_assert_equal( $eve_testing_dom( view ).textContent, 'AL' )
		},

		'avatar: empty name falls back to question mark'( $ ) {
			const view = $eve_testing_make( $eve_avatar, $ )
			$mol_assert_equal( $eve_testing_channel( view, 'initials' )(), '?' )
		},

		'avatar: label role only without image'( $ ) {
			const plain = $eve_testing_make( $eve_avatar, $, { name: ()=> 'Ann Lee' } )
			$eve_testing_dom( plain )
			$mol_assert_equal( $eve_testing_attr( plain, 'role' ), 'img' )
			$mol_assert_equal( $eve_testing_attr( plain, 'aria-label' ), 'Ann Lee' )

			const photo = $eve_testing_make( $eve_avatar, $, {
				name: ()=> 'Ann Lee',
				uri: ()=> 'https://www.w3.org/assets/logos/w3c/w3c-no-bars.svg',
			} )
			const node = $eve_testing_dom( photo )
			$mol_assert_equal( node.getAttribute( 'role' ), null )
			$mol_assert_equal( node.querySelector( 'img' ) !== null, true )
		},

	} )

}
