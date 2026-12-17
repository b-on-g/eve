namespace $ {

	function openable_make( $: $ ) {

		// Класс-тест создаётся при прогоне: impl-класс переписывает
		// `$.$eve_openable` после eval-модуля тестов в бандле.
		class $eve_openable_test extends $eve_openable {

			veto = false
			log = [] as Event[]

			override hide_request( next?: Event ) {
				if( next ) this.log.push( next )
				super.hide_request( next )
				if( this.veto && next ) next.preventDefault()
			}

		}

		const view = new $eve_openable_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_openable, {
		samples: {
			'showed': true,
		},
	} )

	$eve_testing_conformance( $eve_openable, {
		channels: {
			'showed': true,
			'animated': false,
			'hide_on_escape': false,
			'hide_on_outside_click': true,
		},
	} )

	$eve_testing_overlay( {
		make: openable_make,
		showed: view => view.showed(),
		show: view => { view.show() },
		hide: ( view, event )=> { view.hide( event ) },
		key_down: ( view, event )=> { view.event_key_down( event ) },
		outside: ( view, event )=> { view.interact_outside( event ) },
		veto: ( view, on )=> { view.veto = on },
		outside_option: ( view, on )=> { view.hide_on_outside_click( on ) },
		presence: view => view.presence(),
		presence_end: view => { view.presence_end() },
		skip: [
			// Стек уровней и возврат фокуса живут в $eve_dismissable
			'overlay: escape closes only top level',
			'overlay: focus returns to trigger',
		],
	} )

	$mol_test( {

		'openable: defaults follow ariakit'( $ ) {
			const view = openable_make( $ )
			$mol_assert_equal( view.hide_on_escape(), true )
			$mol_assert_equal( view.hide_on_outside_click(), false )
			$mol_assert_equal( view.showed(), false )
		},

		'openable: toggle flips showed'( $ ) {
			const view = openable_make( $ )
			view.toggle()
			$mol_assert_equal( view.showed(), true )
			view.toggle()
			$mol_assert_equal( view.showed(), false )
		},

		'openable: hide request is explicit cancelable event'( $ ) {
			const view = openable_make( $ )
			view.show()
			view.hide()
			$mol_assert_equal( view.log.length, 1 )
			$mol_assert_equal( view.log[ 0 ].cancelable, true )
			$mol_assert_equal( view.log[ 0 ].type, 'hide_request' )
		},

		'openable: source event serves as hide request'( $ ) {
			const view = openable_make( $ )
			view.show()
			const event = $eve_testing_key_event( $mol_keyboard_code.escape )
			view.hide( event )
			$mol_assert_equal( view.log[ 0 ], event )
			$mol_assert_equal( view.showed(), false )
		},

		'openable: already prevented event is ignored'( $ ) {
			const view = openable_make( $ )
			view.show()
			const event = $eve_testing_click_event()
			event.preventDefault()
			view.hide( event )
			$mol_assert_equal( view.showed(), true )
			$mol_assert_equal( view.log.length, 0 )
		},

		'openable: escape ignored when option off'( $ ) {
			const view = openable_make( $ )
			view.hide_on_escape( false )
			view.show()
			view.event_key_down( $eve_testing_key_event( $mol_keyboard_code.escape ) )
			$mol_assert_equal( view.showed(), true )
		},

		'openable: other keys do not hide'( $ ) {
			const view = openable_make( $ )
			view.show()
			view.event_key_down( $eve_testing_key_event( $mol_keyboard_code.enter ) )
			view.event_key_down( $eve_testing_key_event( $mol_keyboard_code.left ) )
			$mol_assert_equal( view.showed(), true )
		},

		'openable: outside click with option hides'( $ ) {
			const view = openable_make( $ )
			view.hide_on_outside_click( true )
			view.show()
			const event = $eve_testing_click_event()
			view.interact_outside( event )
			$mol_assert_equal( view.showed(), false )
		},

	} )

}
