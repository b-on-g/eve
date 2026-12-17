namespace $ {

	class $eve_checkbox_labelled_test extends $eve_checkbox_labelled {

		label_text = ''

		override label() {
			return this.label_text
		}

	}

	function labelled_make( $: $ ) {
		const view = new $eve_checkbox_labelled_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_checkbox_labelled, {
		samples: {
			'label': 'Buy milk',
			'checked': true,
			'size': 's',
		},
	} )

	$eve_testing_toggle( {
		make: labelled_make,
		disable: ( view, on )=> { view.disabled( on ) },
		toggle: ( view, event )=> { view.Checkbox().event_click( event ) },
		check: view => view.checked(),
		aria: view => view.Checkbox().aria_checked(),
		indeterminate: ( view, on )=> { view.indeterminate( on ) },
	} )

	$mol_test( {

		'checkbox labelled: label slot feeds the text slot'( $ ) {
			const view = labelled_make( $ )
			view.label_text = 'Buy milk'
			$mol_assert_equal( view.Label().content(), 'Buy milk' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_dom( view ).nodeName.toLowerCase(), 'label' )
		},

		'checkbox labelled: checkbox mirrors the row channels'( $ ) {
			const view = labelled_make( $ )
			view.checked( true )
			view.indeterminate( true )
			$mol_assert_equal( view.Checkbox().checked(), true )
			$mol_assert_equal( view.Checkbox().aria_checked(), 'mixed' )
		},

		'checkbox labelled: disabled row click is canceled'( $ ) {
			const view = labelled_make( $ )
			view.disabled( true )
			const event = $eve_testing_click_event()
			view.click( event )
			$mol_assert_equal( event.defaultPrevented, true )
		},

	} )

}
