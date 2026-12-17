namespace $ {

	function labelled_make( $: $ ) {
		const view = new $eve_input_logical_switch_labelled()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_input_logical_switch_labelled, {
		samples: {
			'checked': true,
			'disabled': true,
			'colors': 'low',
			'variant': 'ghost',
			'size': 's',
		},
	} )

	$eve_testing_toggle( {
		make: labelled_make,
		disable: ( view, on )=> { view.disabled( on ) },
		toggle: ( view, event )=> { view.Switch().event_click( event ) },
		check: view => view.checked(),
		aria: view => view.Switch().aria_checked(),
	} )

	$mol_test( {

		'logical switch labelled: root is a native label'( $ ) {
			const view = labelled_make( $ )
			$mol_assert_equal( String( view.dom_name() ), 'label' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_dom( view ).querySelector( '[mol_view_error]' ), null )
		},

		'logical switch labelled: row channels mirror into the switch'( $ ) {
			const view = labelled_make( $ )
			view.checked( true )
			view.disabled( true )
			$mol_assert_equal( view.Switch().checked(), true )
			$mol_assert_equal( view.Switch().disabled(), true )
			view.Switch().event_click( $eve_testing_click_event() )
			$mol_assert_equal( view.checked(), true )
		},

	} )

}
