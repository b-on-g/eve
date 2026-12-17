namespace $ {

	$eve_testing_props_suite( $eve_page )

	$eve_testing_conformance( $eve_page, {
		attr: {
			'tabindex': '-1',
		},
	} )

	$mol_test( {

		'page: title renders into heading'( $ ) {
			const view = $eve_testing_make( $eve_page, $, { title: ()=> 'Demo' } )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.querySelector( 'h1' )?.textContent, 'Demo' )
		},

		'page: body content renders below head'( $ ) {
			const view = $eve_testing_make( $eve_page, $, {
				title: ()=> 'Demo',
				body: ()=> [ 'Body text' ],
			} )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.querySelector( 'h1' )?.textContent, 'Demo' )
			$mol_assert_equal( node.textContent?.includes( 'Body text' ), true )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )
		},

	} )

}
