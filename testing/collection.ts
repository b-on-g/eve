namespace $ {

	export type $eve_testing_collection_opts< View > = {

		/** Fresh widget instance with several navigable items. */
		make: ( $: $ )=> View

		/** Item keys in DOM order. */
		ids: ( view: View )=> readonly string[]

		/** Enables or disables one item (`disabled` form: navigation must skip it). */
		disable: ( view: View, id: string, on: boolean )=> void

		/** Invokes the widget key handler the way DOM keydown does. */
		key: ( view: View, event: $eve_testing_key )=> void

		/** Currently active item key (roving `active_id`). */
		active: ( view: View )=> string

		/** Typeahead text of an item, defaults to its key. */
		text?: ( view: View, id: string )=> string

	}

	/**
	 * Category suite for collection-backed widgets with roving navigation
	 * (`$eve_composite` and everything built on it: lists, menus, tablists...).
	 * Contract: DOM order is the navigation order, `active_id` is the single
	 * tab stop origin, `disabled` items are skipped, typeahead walks by prefix.
	 */
	export function $eve_testing_collection< View >( opts: $eve_testing_collection_opts< View > ) {

		const text = ( view: View, id: string )=> opts.text ? opts.text( view, id ) : id

		$mol_test({

			'collection: active id starts at the dom order origin'( $ ) {
				const view = opts.make( $ )
				const ids = opts.ids( view )
				$mol_assert_equal( opts.active( view ), ids[ 0 ] )
			},

			'collection: home and end follow the dom order'( $ ) {
				const view = opts.make( $ )
				const ids = opts.ids( view )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.end ) )
				$mol_assert_equal( opts.active( view ), ids[ ids.length - 1 ] )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.home ) )
				$mol_assert_equal( opts.active( view ), ids[ 0 ] )
			},

			'collection: arrows walk the dom order'( $ ) {
				const view = opts.make( $ )
				const ids = opts.ids( view )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.down ) )
				$mol_assert_equal( opts.active( view ), ids[ 1 ] )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.up ) )
				$mol_assert_equal( opts.active( view ), ids[ 0 ] )
			},

			'collection: disabled items are skipped'( $ ) {
				const view = opts.make( $ )
				const ids = opts.ids( view )
				opts.disable( view, ids[ 1 ], true )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.down ) )
				$mol_assert_equal( opts.active( view ), ids[ 2 ] )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.up ) )
				$mol_assert_equal( opts.active( view ), ids[ 0 ] )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.end ) )
				$mol_assert_equal( opts.active( view ), ids[ ids.length - 1 ] )
				opts.key( view, $eve_testing_key_event( $mol_keyboard_code.home ) )
				$mol_assert_equal( opts.active( view ), ids[ 0 ] )
			},

			'collection: typeahead jumps to the item by prefix'( $ ) {
				const view = opts.make( $ )
				const ids = opts.ids( view )
				const target = ids[ ids.length - 1 ]
				const char = text( view, target ).slice( 0, 1 ).toLowerCase()
				$mol_assert_equal( char === '', false )
				opts.key( view, $eve_testing_key_event( char.toUpperCase().charCodeAt( 0 ) ) )
				$mol_assert_equal( opts.active( view ), target )
			},

		})

	}

}
