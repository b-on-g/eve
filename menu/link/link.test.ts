namespace $ {

	// Рендер в голом node падает: `$mol_state_arg.href()` даёт пустую базу и
	// `new URL( uri, '' )` бросает Invalid URL. Суит обязан рендерить, поэтому
	// даём ссылке резолвимую базу; семантика ниже — на настоящем классе с
	// `$eve_testing_state_arg_safe`.
	const klass = class extends $eve_menu_link {

		override uri_native(): URL {
			return new URL( this.uri() ?? '', 'http://localhost/' )
		}

	}

	Object.defineProperty( klass, 'name', { value: '$eve_menu_link' } )

	$eve_testing_props_suite( klass, {
		samples: {
			'colors': 'danger',
			'size': 'l',
			'selected': true,
		},
	} )

	$mol_test( {

		'menu_link: surface colors map onto the link'( $ ) {
			$eve_testing_state_arg_safe( $, 'tab=home' )
			const view = $eve_testing_make( $eve_menu_link, $ )
			$eve_testing_channel( view, 'colors' )( 'primary' )
			$eve_testing_channel( view, 'size' )( 'l' )
			$eve_testing_channel( view, 'selected' )( true )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.getAttribute( 'eve_menu_link_color' ), 'primary' )
			$mol_assert_equal( node.getAttribute( 'eve_menu_link_size' ), 'l' )
			$mol_assert_equal( node.getAttribute( 'eve_selected' ), 'true' )
		},

	} )

}
