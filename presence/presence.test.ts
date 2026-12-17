namespace $ {

	function presence_make( $: $ ) {
		const view = new $eve_presence()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_presence, {
		samples: {
			'showed': true,
			'animated': false,
		},
	} )

	$eve_testing_conformance( $eve_presence, {
		attr: {
			'data-open': null,
			'data-enter': null,
			'data-leave': null,
		},
		channels: {
			'showed': true,
			'animated': false,
			'animating': true,
		},
	} )

	$mol_test( {

		'presence: machine open animating mounted'( $ ) {
			const view = presence_make( $ )

			$mol_assert_equal( view.showed(), false )
			$mol_assert_equal( view.animating(), false )
			$mol_assert_equal( view.presence(), 'closed' )
			$mol_assert_equal( view.mounted(), false )

			view.showed( true )
			$mol_assert_equal( view.animating(), true )
			$mol_assert_equal( view.presence(), 'enter' )
			$mol_assert_equal( view.mounted(), true )

			view.presence_end()
			$mol_assert_equal( view.animating(), false )
			$mol_assert_equal( view.presence(), 'open' )
			$mol_assert_equal( view.mounted(), true )
		},

		'presence: leave keeps mounted until animation ends'( $ ) {
			const view = presence_make( $ )
			view.showed( true )
			view.presence_end()
			view.showed( false )
			$mol_assert_equal( view.presence(), 'leave' )
			$mol_assert_equal( view.mounted(), true )
			view.presence_end()
			$mol_assert_equal( view.presence(), 'closed' )
			$mol_assert_equal( view.mounted(), false )
		},

		'presence: animated false skips transitions'( $ ) {
			const view = presence_make( $ )
			view.animated( false )
			view.showed( true )
			$mol_assert_equal( view.presence(), 'open' )
			view.showed( false )
			$mol_assert_equal( view.presence(), 'closed' )
		},

		'presence: same showed value does not restart animation'( $ ) {
			const view = presence_make( $ )
			view.showed( true )
			view.presence_end()
			view.showed( true )
			$mol_assert_equal( view.presence(), 'open' )
		},

		'presence: data attributes mirror phase'( $ ) {
			const view = presence_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'data-open' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'data-enter' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'data-leave' ), null )

			view.showed( true )
			view.dom_tree()
			$mol_assert_equal( $eve_testing_attr( view, 'data-open' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'data-enter' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'data-leave' ), null )

			view.presence_end()
			view.dom_tree()
			$mol_assert_equal( $eve_testing_attr( view, 'data-open' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'data-enter' ), null )

			view.showed( false )
			view.dom_tree()
			$mol_assert_equal( $eve_testing_attr( view, 'data-open' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'data-leave' ), 'true' )
		},

	} )

}
