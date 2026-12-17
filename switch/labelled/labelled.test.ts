namespace $ {

	function labelled_make( $: $ ) {
		const view = new $eve_switch_labelled()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_switch_labelled, {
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

		'switch labelled: behaves as the labelled logical switch it extends'( $ ) {
			const view = labelled_make( $ )
			$mol_assert_equal( String( view.dom_name() ), 'label' )
			view.checked( true )
			$mol_assert_equal( view.Switch().checked(), true )
			$mol_assert_equal( view.Switch().aria_checked(), 'true' )
		},

	} )

}
