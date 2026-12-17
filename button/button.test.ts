namespace $ {

	class $eve_button_test extends $eve_button {

		label_text = ''
		hint_text = ''
		enabled_state = true
		fail = false
		log = [] as Event[]

		label() {
			return this.label_text
		}

		hint() {
			return this.hint_text
		}

		enabled() {
			return this.enabled_state
		}

		click( next?: any ): any {
			if( next === undefined ) return null
			if( this.fail ) throw new Error( 'boom' )
			this.log.push( next )
			return next
		}

	}

	class $eve_button_bad_hint extends $eve_button_test {
		hint(): string {
			throw new Error( 'hint boom' )
		}
	}

	function button_make( $: $ ) {
		const view = new $eve_button_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_button, {
		samples: {
			'colors': 'danger',
			'variant': 'outline',
			'size': 's',
			'enabled': false,
			'interactive': false,
			'status': [ new Error( 'boom' ) ],
		},
	} )

	$eve_testing_conformance( $eve_button, {
		role: 'button',
		attr: {
			'role': 'button',
			'tabindex': '0',
			'disabled': null,
			'title': '',
		},
		channels: {
			'colors': 'danger',
			'variant': 'outline',
			'size': 's',
		},
	} )

	$eve_testing_action( {
		make: button_make,
		enable: ( view, on )=> { view.enabled_state = on },
		activate: ( view, event )=> { view.activate( event ) },
		key: ( view, event )=> { view.key_press( event ) },
		events: view => view.log,
	} )

	$mol_test({

		'button: label is rendered as text content'( $ ) {
			const view = button_make( $ )
			view.label_text = 'Go'
			$mol_assert_equal( view.Label().content(), 'Go' )
			$mol_assert_equal( $eve_testing_dom( view ).textContent, 'Go' )
		},

		'button: hint becomes title attribute'( $ ) {
			const view = button_make( $ )
			view.hint_text = 'Help'
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'title' ), 'Help' )
		},

		'button: hint error degrades to empty title'( $ ) {
			const view = new $eve_button_bad_hint()
			view.$ = $
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'title' ), '' )
		},

		'button: enabled state hides disabled attribute'( $ ) {
			const view = button_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'disabled' ), null )
			$mol_assert_equal( $eve_testing_attr( view, 'tabindex' ), '0' )
		},

		'button: disabled state blocks tab stop'( $ ) {
			const view = button_make( $ )
			view.enabled_state = false
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'disabled' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( view, 'tabindex' ), '-1' )
		},

		'button: click error moves to status and speck'( $ ) {
			const view = button_make( $ )
			view.fail = true
			$mol_assert_fail( ()=> { view.activate( $eve_testing_click_event() ) }, 'boom' )
			return Promise.resolve().then( ()=> {
				$mol_assert_equal( view.error() !== '', true )
				$mol_assert_equal( view.sub_visible().length, 2 )
				view.fail = false
				view.activate( $eve_testing_click_event() )
				$mol_assert_equal( view.error(), '' )
				$mol_assert_equal( view.sub_visible().length, 1 )
			} )
		},

		'button: activation without event is ignored'( $ ) {
			const view = button_make( $ )
			view.event_activate( undefined )
			$mol_assert_equal( view.log.length, 0 )
		},

		'button: sub visible hides speck without error'( $ ) {
			const view = button_make( $ )
			$mol_assert_equal( view.sub_visible().length, 1 )
		},

		'button: status keeps error codes from actions'( $ ) {
			const view = button_make( $ )
			$mol_assert_equal( view.status().length, 0 )
			view.activate( $eve_testing_click_event() )
			$mol_assert_equal( view.status().length, 1 )
		},

		'button: dom node is interactive surface with single text slot'( $ ) {
			const view = button_make( $ )
			$mol_assert_equal( view.interactive(), true )
			$mol_assert_equal( view.sub().length, 1 )
			$mol_assert_equal( view.dom_name(), $eve_testing_dom( view ).nodeName.toLowerCase() )
		},

	})

}
