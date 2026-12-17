namespace $ {

	class $eve_checkbox_test extends $eve_checkbox {

		log = [] as Event[]

		override event_click( next?: Event ) {
			if( !next ) return super.event_click( next! )
			this.log.push( next )
			return super.event_click( next )
		}

	}

	function checkbox_make( $: $ ) {
		const view = new $eve_checkbox_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_checkbox, {
		samples: {
			'checked': true,
			'enabled': false,
		},
	} )

	$eve_testing_conformance( $eve_checkbox, {
		role: 'checkbox',
		attr: {
			'role': 'checkbox',
			'aria-checked': 'false',
			'mol_check_checked': null,
			'disabled': null,
		},
		channels: {
			'checked': true,
			'disabled': true,
			'indeterminate': true,
			'click_toggle': false,
		},
	} )

	$eve_testing_toggle( {
		make: checkbox_make,
		disable: ( view, on )=> { view.disabled( on ) },
		toggle: ( view, event )=> { view.event_click( event ) },
		check: view => view.checked(),
		aria: view => view.aria_checked(),
		indeterminate: ( view, on )=> { view.indeterminate( on ) },
	} )

	$mol_test( {

		'checkbox: variant mirrors checked state'( $ ) {
			const view = checkbox_make( $ )
			$mol_assert_equal( view.variant(), 'outline' )
			view.checked( true )
			$mol_assert_equal( view.variant(), 'solid' )
		},

		'checkbox: indeterminate wins over checked in aria'( $ ) {
			const view = checkbox_make( $ )
			view.checked( true )
			view.indeterminate( true )
			$mol_assert_equal( view.aria_checked(), 'mixed' )
		},

		'checkbox: click_toggle false keeps external control'( $ ) {
			const view = checkbox_make( $ )
			view.click_toggle( false )
			view.event_click( $eve_testing_click_event() )
			$mol_assert_equal( view.checked(), false )
		},

		'checkbox: disabled click reverts default without toggle'( $ ) {
			const view = checkbox_make( $ )
			view.disabled( true )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( event.defaultPrevented, true )
			$mol_assert_equal( view.checked(), false )
		},

		'checkbox: click consumes event default'( $ ) {
			const view = checkbox_make( $ )
			const event = $eve_testing_click_event()
			view.event_click( event )
			$mol_assert_equal( event.defaultPrevented, true )
			$mol_assert_equal( view.checked(), true )
		},

		'checkbox: already handled event is ignored'( $ ) {
			const view = checkbox_make( $ )
			const event = $eve_testing_click_event()
			event.preventDefault()
			view.event_click( event )
			$mol_assert_equal( view.checked(), false )
		},

		'checkbox: dom reflects checked state'( $ ) {
			const view = checkbox_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'mol_check_checked' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-checked' ), 'false' )
			view.checked( true )
			view.dom_tree()
			$mol_assert_equal( $eve_testing_attr( view, 'mol_check_checked' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-checked' ), 'true' )
		},

		'checkbox: icon check slot is rendered'( $ ) {
			const view = checkbox_make( $ )
			$mol_assert_equal( view.sub().length, 1 )
			$mol_assert_equal( view.Icon() instanceof $mol_icon_check, true )
		},

	} )

}
