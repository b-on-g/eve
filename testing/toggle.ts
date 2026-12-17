namespace $ {

	export type $eve_testing_toggle_opts< View > = {

		/** Fresh widget instance. */
		make: ( $: $ )=> View

		/** Enables or disables the widget. */
		disable: ( view: View, on: boolean )=> void

		/** Invokes the widget toggle handler the way DOM click does. */
		toggle: ( view: View, event: Event )=> void

		/** Current checked state. */
		check: ( view: View )=> boolean

		/** aria-checked semantic value. */
		aria: ( view: View )=> string

		/** Optional indeterminate state. */
		indeterminate?: ( view: View, on: boolean )=> void

	}

	/**
	 * Behavior suite for toggle widgets (checkbox, switch, radio, chip-like pickers).
	 * Contract: aria-checked always mirrors state, indeterminate renders as mixed.
	 */
	export function $eve_testing_toggle< View >( opts: $eve_testing_toggle_opts< View > ) {

		$mol_test({

			'toggle: switches on and off'( $ ) {
				const view = opts.make( $ )
				$mol_assert_equal( opts.check( view ), false )
				opts.toggle( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.check( view ), true )
				opts.toggle( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.check( view ), false )
			},

			'toggle: disabled blocks switching'( $ ) {
				const view = opts.make( $ )
				opts.disable( view, true )
				opts.toggle( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.check( view ), false )
			},

			'toggle: aria-checked mirrors state'( $ ) {
				const view = opts.make( $ )
				$mol_assert_equal( opts.aria( view ), 'false' )
				opts.toggle( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.aria( view ), 'true' )
			},

			'toggle: indeterminate is mixed'( $ ) {
				if( !opts.indeterminate ) return
				const view = opts.make( $ )
				opts.indeterminate!( view, true )
				$mol_assert_equal( opts.aria( view ), 'mixed' )
				opts.indeterminate!( view, false )
				$mol_assert_equal( opts.aria( view ), 'false' )
			},

		})

	}

}
