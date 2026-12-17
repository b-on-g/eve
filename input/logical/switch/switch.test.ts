namespace $ {

	function switch_make( $: $ ) {
		const view = new $eve_input_logical_switch()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_input_logical_switch, {
		samples: {
			'checked': true,
			'disabled': true,
			'colors': 'low',
			'variant': 'solid',
			'size': 'm',
		},
	} )

	$eve_testing_conformance( $eve_input_logical_switch, {
		role: 'switch',
		attr: {
			'role': 'switch',
			'aria-checked': 'false',
		},
		channels: {
			'checked': true,
			'disabled': true,
		},
	} )

	$eve_testing_toggle( {
		make: switch_make,
		disable: ( view, on )=> { view.disabled( on ) },
		toggle: ( view, event )=> { view.event_click( event ) },
		check: view => view.checked(),
		aria: view => view.aria_checked(),
	} )

	$mol_test( {

		'logical switch: click toggles and cancels the native action'( $ ) {
			const view = switch_make( $ )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( view.checked(), true )
			$mol_assert_equal( event.defaultPrevented, true )
		},

		'logical switch: disabled click is canceled and ignored'( $ ) {
			const view = switch_make( $ )
			view.disabled( true )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( event.defaultPrevented, true )
			$mol_assert_equal( view.checked(), false )
		},

		'logical switch: styles mirror the checked state'( $ ) {
			const view = switch_make( $ )
			$mol_assert_equal( view.variant(), 'outline' )
			$mol_assert_equal( view.direction(), 'row' )
			$mol_assert_equal( view.switch_colors(), 'low' )
			view.checked( true )
			$mol_assert_equal( view.variant(), 'solid' )
			$mol_assert_equal( view.direction(), 'row-reverse' )
			$mol_assert_equal( view.switch_colors(), 'primary' )
		},

		'logical switch: slider is rendered inside the button'( $ ) {
			const view = switch_make( $ )
			const node = $eve_testing_dom( view )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )
			$mol_assert_equal( String( view.dom_name() ), 'button' )
		},

	} )

}
