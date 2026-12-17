namespace $ {

	class $eve_radio_test extends $eve_radio {

		name_text = ''
		value_text = ''

		override name() {
			return this.name_text
		}

		override value() {
			return this.value_text
		}

	}

	function radio_make( $: $ ) {
		const view = new $eve_radio_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_radio, {
		samples: {
			'name': 'lang',
			'value': 'en',
			'checked': true,
		},
	} )

	$eve_testing_conformance( $eve_radio, {
		role: 'radio',
		attr: {
			'role': 'radio',
			'aria-checked': 'false',
			'mol_check_checked': null,
			'disabled': null,
		},
		channels: {
			'checked': true,
			'disabled': true,
		},
	} )

	$mol_test( {

		'radio: click selects the option'( $ ) {
			const view = radio_make( $ )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( view.checked(), true )
			$mol_assert_equal( event.defaultPrevented, true )
		},

		'radio: click never unchecks the option'( $ ) {
			const view = radio_make( $ )
			view.event_click( $eve_testing_click_event() )
			view.event_click( $eve_testing_click_event() )
			$mol_assert_equal( view.checked(), true )
			$mol_assert_equal( view.aria_checked(), 'true' )
		},

		'radio: disabled click is canceled and ignored'( $ ) {
			const view = radio_make( $ )
			view.disabled( true )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( event.defaultPrevented, true )
			$mol_assert_equal( view.checked(), false )
		},

		'radio: variant mirrors checked state'( $ ) {
			const view = radio_make( $ )
			$mol_assert_equal( view.variant(), 'outline' )
			view.checked( true )
			$mol_assert_equal( view.variant(), 'solid' )
		},

		'radio: name and value feed the native input'( $ ) {
			const view = radio_make( $ )
			view.name_text = 'lang'
			view.value_text = 'en'
			const node = view.Input().dom_tree() as HTMLInputElement
			$mol_assert_equal( node.getAttribute( 'type' ), 'radio' )
			$mol_assert_equal( node.getAttribute( 'name' ), 'lang' )
			$mol_assert_equal( node.getAttribute( 'value' ), 'en' )
			$mol_assert_equal( node.id, view.dom_id() )
		},

	} )

}
