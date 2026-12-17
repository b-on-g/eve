namespace $ {

	export type $eve_testing_action_opts< View > = {

		/** Fresh widget instance with journal of fired actions. */
		make: ( $: $ )=> View

		/** Enables or disables the widget. */
		enable: ( view: View, on: boolean )=> void

		/** Invokes the widget click handler the way DOM click does. */
		activate: ( view: View, event: Event )=> void

		/** Invokes the widget key handler the way DOM keydown does. */
		key: ( view: View, event: $eve_testing_key )=> void

		/** Fired actions recorded by the widget instance. */
		events: ( view: View )=> readonly unknown[]

	}

	/**
	 * Behavior suite for action widgets (button, link, command).
	 * Keyboard contract per WAI-ARIA APG button pattern: Enter and Space activate.
	 */
	export function $eve_testing_action< View >( opts: $eve_testing_action_opts< View > ) {

		$mol_test({

			'action: click fires'( $ ) {
				const view = opts.make( $ )
				opts.activate( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.events( view ).length, 1 )
			},

			'action: disabled blocks click'( $ ) {
				const view = opts.make( $ )
				opts.enable( view, false )
				opts.activate( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.events( view ).length, 0 )
			},

			'action: enter fires'( $ ) {
				const view = opts.make( $ )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.enter ) )
				$mol_assert_equal( opts.events( view ).length, 1 )
			},

			'action: space fires'( $ ) {
				const view = opts.make( $ )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.space ) )
				$mol_assert_equal( opts.events( view ).length, 1 )
			},

			'action: other keys do not fire'( $ ) {
				const view = opts.make( $ )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.left ) )
				$mol_assert_equal( opts.events( view ).length, 0 )
			},

		})

	}

}
