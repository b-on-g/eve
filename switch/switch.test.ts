namespace $ {

	function switch_make( $: $ ) {
		const view = new $eve_switch()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_switch, {
		samples: {
			'checked': true,
			'disabled': true,
			'colors': 'low',
			'variant': 'solid',
			'size': 'm',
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

		'switch: behaves as the logical switch it extends'( $ ) {
			const view = switch_make( $ )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( view.checked(), true )
			$mol_assert_equal( view.aria_checked(), 'true' )
			$mol_assert_equal( view.variant(), 'solid' )
			$mol_assert_equal( event.defaultPrevented, true )
		},

		'switch: renders without holes'( $ ) {
			const view = switch_make( $ )
			$mol_assert_equal( $eve_testing_dom( view ).querySelector( '[mol_view_error]' ), null )
		},

	} )

}
