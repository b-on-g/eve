namespace $ {

	function field_make( $: $ ) {
		const view = new $eve_field()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_field, {
		samples: {
			'label': 'Name',
			'descr': 'Hint',
			'error': 'Boom',
			'error_visible': true,
			'required': true,
			'disabled': true,
		},
	} )

	$eve_testing_props_suite( $eve_field_body, {
		samples: {
			'colors': 'low',
			'variant': 'solid',
			'size': 'm',
		},
	} )

	$eve_testing_props_suite( $eve_field_contract )
	$eve_testing_props_suite( $eve_field_descr )
	$eve_testing_props_suite( $eve_field_error )
	$eve_testing_props_suite( $eve_field_label )

	$eve_testing_conformance( $eve_field, {
		attr: {
			'role': null,
		},
		channels: {
			'label': 'Name',
			'descr': 'Hint',
			'error': 'Boom',
			'error_visible': true,
			'required': true,
			'disabled': true,
		},
	} )

	$eve_testing_field( {
		make: field_make,
		label: view => view.Label(),
		control: view => view.control(),
		descr: view => view.Descr(),
		error: view => view.Error(),
		set_descr: ( view, text )=> { view.descr( text ) },
		set_error: ( view, text, visible )=> {
			view.error( text )
			view.error_visible( visible )
		},
		set_required: ( view, on )=> { view.required( on ) },
	} )

	$mol_test( {

		'field: describedby is absent without description and error'( $ ) {
			const view = field_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'aria-describedby' ), null )
		},

		'field: error text is rendered only when visible'( $ ) {
			const view = field_make( $ )
			view.error( 'Boom' )
			$eve_testing_dom( view )
			const node = view.Error().dom_node()
			$mol_assert_equal( node.textContent, '' )
			view.error_visible( true )
			view.dom_tree()
			$mol_assert_equal( node.textContent, 'Boom' )
		},

		'field: disabled mirrors to aria-disabled of the control'( $ ) {
			const view = field_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'aria-disabled' ), null )
			view.disabled( true )
			view.dom_tree()
			$mol_assert_equal( $eve_testing_attr( view.control(), 'aria-disabled' ), 'true' )
		},

		'field: label text channel fills the label node'( $ ) {
			const view = field_make( $ )
			view.label( 'E-mail' )
			$eve_testing_dom( view )
			const node = view.Label().dom_node()
			$mol_assert_equal( node.textContent, 'E-mail' )
			$mol_assert_equal( node.tagName.toLowerCase(), 'label' )
			$mol_assert_equal( node.getAttribute( 'for' ), view.control().dom_node().id )
		},

		'field: label part renders as a native label element'( $ ) {
			const view = field_make( $ )
			$eve_testing_dom( view )
			const node = view.Label().dom_node()
			$mol_assert_equal( node.tagName.toLowerCase(), 'label' )
			$mol_assert_equal( view.Label().dom_name(), 'label' )
		},

		'field: body wraps the control through the contract ghost'( $ ) {
			const view = field_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( view.Body().dom_node().contains( view.control().dom_node() ), true )
		},

	} )

}
