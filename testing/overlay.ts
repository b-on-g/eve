namespace $ {

	export type $eve_testing_overlay_opts< View extends $mol_view > = {

		/** Fresh overlay instance, optionally with the focus-return trigger bound. */
		make: ( $: $ )=> View

		/** Current open state. */
		showed: ( view: View )=> boolean

		/** Opens the overlay. */
		show: ( view: View )=> void

		/** Requests closing the overlay. */
		hide: ( view: View, event?: Event )=> void

		/** Delivers keydown the way DOM does. */
		key_down: ( view: View, event: $eve_testing_key )=> void

		/** Delivers the «click outside» the way the level registry does. */
		outside: ( view: View, event: Event )=> void

		/** Enables the cancelable «hide request» veto (preventDefault refuses closing). */
		veto: ( view: View, on: boolean )=> void

		/** Enables the `hide_on_outside_click` option. */
		outside_option: ( view: View, on: boolean )=> void

		/** Presence phase: `closed` | `enter` | `open` | `leave`. */
		presence: ( view: View )=> string

		/** Ends the presence transition (`transitionend`). */
		presence_end: ( view: View )=> void

		/** Binds the focus-return trigger when the core supports it. */
		focus_return?: ( view: View, trigger: HTMLElement )=> void

		/** Names of generated tests to skip. */
		skip?: string[]

	}

	/**
	 * Behavior suite for overlay cores (openable/dismissable/popper family).
	 * Contract: cancelable hide request, Escape discipline of the level stack,
	 * outside clicks behind an option, focus return, presence transitions.
	 */
	export function $eve_testing_overlay< View extends $mol_view >( opts: $eve_testing_overlay_opts< View > ) {

		const skip = opts.skip ?? []

		const cases: Record< string, ( $: $ )=> void > = {

			'overlay: showed round trip'( $ ) {
				const view = opts.make( $ )
				$mol_assert_equal( opts.showed( view ), false )
				opts.show( view )
				$mol_assert_equal( opts.showed( view ), true )
				opts.hide( view )
				$mol_assert_equal( opts.showed( view ), false )
			},

			'overlay: hide request is cancellable'( $ ) {
				const view = opts.make( $ )
				opts.show( view )
				opts.veto( view, true )
				opts.hide( view )
				$mol_assert_equal( opts.showed( view ), true )
				opts.veto( view, false )
				opts.hide( view )
				$mol_assert_equal( opts.showed( view ), false )
			},

			'overlay: escape hides'( $ ) {
				const view = opts.make( $ )
				opts.show( view )
				opts.key_down( view, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( view ), false )
			},

			'overlay: escape hide is cancellable'( $ ) {
				const view = opts.make( $ )
				opts.show( view )
				opts.veto( view, true )
				opts.key_down( view, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( view ), true )
				opts.veto( view, false )
				opts.key_down( view, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( view ), false )
			},

			'overlay: outside click hides when option on'( $ ) {
				const view = opts.make( $ )
				opts.outside_option( view, true )
				opts.show( view )
				opts.outside( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.showed( view ), false )
			},

			'overlay: outside click ignored when option off'( $ ) {
				const view = opts.make( $ )
				opts.show( view )
				opts.outside( view, $eve_testing_click_event() )
				$mol_assert_equal( opts.showed( view ), true )
				// Тест чистит стек уровней за собой: синглтон-реестр глобален.
				opts.hide( view )
			},

			'overlay: escape closes only top level'( $ ) {
				const bottom = opts.make( $ )
				const top = opts.make( $ )
				opts.show( bottom )
				opts.show( top )
				opts.key_down( bottom, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( bottom ), true )
				$mol_assert_equal( opts.showed( top ), true )
				opts.key_down( top, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( top ), false )
				$mol_assert_equal( opts.showed( bottom ), true )
				opts.key_down( bottom, $eve_testing_key_event( $mol_keyboard_code.escape ) )
				$mol_assert_equal( opts.showed( bottom ), false )
			},

			'overlay: presence enter open leave closed'( $ ) {
				const view = opts.make( $ )
				opts.show( view )
				$mol_assert_equal( opts.presence( view ), 'enter' )
				opts.presence_end( view )
				$mol_assert_equal( opts.presence( view ), 'open' )
				opts.hide( view )
				$mol_assert_equal( opts.presence( view ), 'leave' )
				opts.presence_end( view )
				$mol_assert_equal( opts.presence( view ), 'closed' )
			},

			'overlay: focus returns to trigger'( $ ) {
				if( !opts.focus_return ) return

				const doc = $mol_dom_context.document
				const trigger = doc.createElement( 'button' )
				doc.body.appendChild( trigger )
				trigger.focus()

				const view = opts.make( $ )
				doc.body.appendChild( $eve_testing_dom( view ) )
				opts.focus_return( view, trigger )
				opts.show( view )

				const other = doc.createElement( 'button' )
				doc.body.appendChild( other )
				other.focus()

				opts.hide( view )
				$mol_assert_equal( doc.activeElement, trigger )

				trigger.remove()
				other.remove()
			},

		}

		for( const name in cases ) {
			if( skip.includes( name ) ) continue
			$mol_test({ [ name ]: cases[ name ] })
		}

	}

}
