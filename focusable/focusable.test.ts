namespace $ {

	function focusable_make( $: $ ) {

		// Базовый класс берётся в момент прогона теста: в бандле impl-класс
		// переписывает `$.$eve_focusable` после eval-модуля тестов (см. testing/README).
		class $eve_focusable_test extends $eve_focusable {

			focused_state = false

			override focused( next?: boolean ) {
				if( next !== undefined ) this.focused_state = next
				return this.focused_state
			}

		}

		const view = new $eve_focusable_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_focusable, {
		samples: {
			'focus_trap': true,
		},
	} )

	$eve_testing_conformance( $eve_focusable, {
		attr: {
			'tabindex': '0',
			'aria-disabled': null,
			'disabled': null,
			'data-focus': null,
			'data-focus-visible': null,
		},
		channels: {
			'disabled': true,
			'accessible_when_disabled': true,
			'focus_trap': true,
			'focus_visible': true,
		},
	} )

	$mol_test( {

		'focusable: native disabled drops tab stop'( $ ) {
			const view = focusable_make( $ )
			view.disabled( true )
			$mol_assert_equal( view.nav_allowed(), false )
			$mol_assert_equal( view.tab_index(), -1 )
			$mol_assert_equal( view.disabled_native(), true )
			$mol_assert_equal( view.aria_disabled(), false )

			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'disabled' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'tabindex' ), '-1' )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-disabled' ), null )
		},

		'focusable: aria disabled stays in navigation'( $ ) {
			const view = focusable_make( $ )
			view.disabled( true )
			view.accessible_when_disabled( true )
			$mol_assert_equal( view.nav_allowed(), true )
			$mol_assert_equal( view.tab_index(), 0 )
			$mol_assert_equal( view.disabled_native(), false )
			$mol_assert_equal( view.aria_disabled(), true )

			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-disabled' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'disabled' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'tabindex' ), '0' )
		},

		'focusable: focus visible only for keyboard modality'( $ ) {
			const view = focusable_make( $ )
			view.event_key_down( $eve_testing_key_event( $mol_keyboard_code.tab ) )
			view.event_focus( $eve_testing_click_event() )
			$mol_assert_equal( view.focus_visible(), true )
			$mol_assert_equal( view.data_focus_visible(), false )

			view.focused( true )
			$mol_assert_equal( view.data_focus_visible(), true )

			view.event_pointer_down( $eve_testing_click_event() )
			$mol_assert_equal( view.focus_visible(), false )
			$mol_assert_equal( view.data_focus_visible(), false )

			view.event_blur( $eve_testing_click_event() )
			$mol_assert_equal( view.focus_visible(), false )
		},

		'focusable: cycle steps wrap through items'( $ ) {
			$mol_assert_equal( $eve_focusable_cycle( [], null ), null )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], null ), 'a' )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], null, true ), 'b' )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], 'a' ), 'b' )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], 'b' ), 'a' )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], 'b', true ), 'a' )
			$mol_assert_equal( $eve_focusable_cycle( [ 'a', 'b' ], 'x' ), 'a' )
		},

		'focusable: trap cycles tab inside the layer'( $ ) {
			const doc = $mol_dom_context.document
			const view = focusable_make( $ )
			const node = $eve_testing_dom( view )
			doc.body.appendChild( node )

			const first = doc.createElement( 'button' )
			const second = doc.createElement( 'button' )
			node.appendChild( first )
			node.appendChild( second )

			$mol_assert_equal( view.focus_items().length, 2 )

			view.focus_trap( true )
			first.focus()
			const event = $eve_testing_key_event( $mol_keyboard_code.tab )
			view.event_key_down( event )
			$mol_assert_equal( doc.activeElement, second )
			$mol_assert_equal( event.defaultPrevented, true )

			view.event_key_down( $eve_testing_key_event( $mol_keyboard_code.tab ) )
			$mol_assert_equal( doc.activeElement, first )

			node.remove()
		},

		'focusable: trap passes tab when off'( $ ) {
			const view = focusable_make( $ )
			const event = $eve_testing_key_event( $mol_keyboard_code.tab )
			view.event_key_down( event )
			$mol_assert_equal( event.defaultPrevented, false )
		},

	} )

}
