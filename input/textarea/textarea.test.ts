namespace $ {

	function textarea_make( $: $ ) {
		const view = new $eve_input_textarea()
		view.$ = $
		return view
	}

	function textarea_node( view: $eve_input_textarea ) {
		return view.control().dom_node() as HTMLTextAreaElement
	}

	$eve_testing_props_suite( $eve_input_textarea, {
		samples: {
			'value': 'line 1\nline 2',
			'length_max': 100,
			'clearable': true,
			'label': 'Message',
			'descr': 'Hint',
			'error': 'Boom',
			'error_visible': true,
			'required': true,
		},
	} )

	$eve_testing_conformance( $eve_input_textarea, {
		channels: {
			'value': 'Hello',
			'hint': 'Comment',
			'length_max': 100,
		},
	} )

	$eve_testing_field( {
		make: textarea_make,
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

		'input: textarea is a multiline stock control'( $ ) {
			const view = textarea_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( textarea_node( view ).tagName.toLowerCase(), 'textarea' )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'type' ), null )
		},

		'input: textarea value round trip'( $ ) {
			const view = textarea_make( $ )
			view.value( 'line 1\nline 2' )
			$eve_testing_dom( view )
			$mol_assert_equal( view.value(), 'line 1\nline 2' )
			$mol_assert_equal( textarea_node( view ).value, 'line 1\nline 2' )
		},

		'input: textarea readonly and disabled forms'( $ ) {
			const view = textarea_make( $ )
			$eve_testing_dom( view )
			view.readonly( true )
			view.dom_tree()
			$mol_assert_equal( textarea_node( view ).readOnly, true )
			view.disabled( true )
			view.dom_tree()
			$mol_assert_equal( textarea_node( view ).disabled, true )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'aria-disabled' ), 'true' )
		},

	} )

}
