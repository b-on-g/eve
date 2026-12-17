namespace $ {

	function input_make( $: $ ) {
		const view = new $eve_input()
		view.$ = $
		return view
	}

	function input_node( view: $eve_input ) {
		return view.control().dom_node() as HTMLInputElement
	}

	$eve_testing_props_suite( $eve_input, {
		samples: {
			'value': 'Hello',
			'length_max': 5,
			'type': 'password',
			'label': 'Name',
			'descr': 'Hint',
			'error': 'Boom',
			'error_visible': true,
			'required': true,
		},
	} )

	$eve_testing_conformance( $eve_input, {
		channels: {
			'value': 'Hello',
			'hint': 'Email',
			'clearable': true,
			'readonly': true,
			'length_max': 5,
			'type': 'password',
		},
	} )

	$eve_testing_field( {
		make: input_make,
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

		'input: value round trip reaches the dom'( $ ) {
			const view = input_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( input_node( view ).value, '' )
			view.value( 'Hi' )
			view.dom_tree()
			$mol_assert_equal( view.value(), 'Hi' )
			$mol_assert_equal( input_node( view ).value, 'Hi' )
		},

		'input: uncontrolled value keeps internal state'( $ ) {
			const view = input_make( $ )
			view.value( 'draft' )
			$mol_assert_equal( view.value(), 'draft' )
		},

		'input: controlled value delegates to the owner store'( $ ) {

			class Controlled extends $eve_input {
				store = 'seed'
				override value( next?: string ) {
					if( next !== undefined ) this.store = next
					return this.store
				}
			}

			const view = new Controlled()
			view.$ = $

			$mol_assert_equal( view.value(), 'seed' )
			view.value( 'typed' )
			$mol_assert_equal( view.store, 'typed' )
			$mol_assert_equal( view.value(), 'typed' )

		},

		'input: allow clear empties the value'( $ ) {
			const view = input_make( $ )
			view.value( 'Hi' )
			$mol_assert_equal( view.content().length, 1 )
			view.clearable( true )
			$mol_assert_equal( view.content().length, 2 )
			view.clear( $eve_testing_click_event() )
			$mol_assert_equal( view.value(), '' )
			$mol_assert_equal( view.content().length, 1 )
		},

		'input: clear respects preventDefault'( $ ) {
			const view = input_make( $ )
			view.clearable( true )
			view.value( 'Hi' )
			const event = $eve_testing_click_event()
			event.preventDefault()
			view.clear( event )
			$mol_assert_equal( view.value(), 'Hi' )
		},

		'input: disabled and readonly in two forms'( $ ) {
			const view = input_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( input_node( view ).disabled, false )
			$mol_assert_equal( input_node( view ).readOnly, false )
			view.readonly( true )
			view.dom_tree()
			$mol_assert_equal( input_node( view ).readOnly, true )
			view.disabled( true )
			view.dom_tree()
			$mol_assert_equal( input_node( view ).disabled, true )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'aria-disabled' ), 'true' )
		},

		'input: maxlength and hint map to dom'( $ ) {
			const view = input_make( $ )
			view.length_max( 5 )
			view.hint( 'Email' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'maxlength' ), '5' )
			$mol_assert_equal( $eve_testing_attr( view.control(), 'placeholder' ), 'Email' )
		},

		'input: clear is hidden for disabled and empty states'( $ ) {
			const view = input_make( $ )
			view.clearable( true )
			$mol_assert_equal( view.content().length, 1 )
			view.value( 'Hi' )
			$mol_assert_equal( view.content().length, 2 )
			view.disabled( true )
			$mol_assert_equal( view.content().length, 1 )
		},

	} )

}
