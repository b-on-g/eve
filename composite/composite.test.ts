namespace $ {

	class $eve_composite_test extends $eve_composite {

		ids = [] as string[]
		row_of = {} as Record< string, string >
		marks = {} as Record< string, {
			disabled?: boolean
			aria?: boolean
			text?: string
		} >
		selected = [] as string[]

		override option_ids() {
			return this.ids
		}

		override option_row( id: string ) {
			return this.row_of[ id ] ?? ''
		}

		override option_disabled( id: string ) {
			return this.marks[ id ]?.disabled ?? false
		}

		override option_aria_disabled( id: string ) {
			return this.marks[ id ]?.aria ?? false
		}

		override option_typeahead( id: string ) {
			return this.marks[ id ]?.text ?? id
		}

		override option_select( id: string, event?: Event ) {
			this.selected.push( id )
			return event ?? null
		}

	}

	function composite_make( $: $ ) {
		const view = new $eve_composite_test()
		view.$ = $
		return view
	}

	function composite_key( code: $mol_keyboard_code ) {
		return $eve_testing_key_event( code )
	}

	$eve_testing_props_suite( $eve_composite, {
		// Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ) и
		// внутренние probe-хелперы: классифицируются как диспетчеры пункта/события,
		// вызываются с probe-значением; «голое» чтение без аргумента падает.
		handlers: [
			'char_of',
			'focus_option',
			'nearest_id',
			'option_activatable',
			'option_active',
			'option_dom_id',
			'option_index',
			'option_navigable',
			'option_row',
			'option_select',
			'option_tab_index',
			'option_typeahead',
			'typeahead_push',
		],
		samples: {
			'char_of': 'a',
			'focus_option': 'probe',
			'nearest_id': [],
			'option_activatable': 'probe',
			'option_active': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_select': 'probe',
			'option_tab_index': 'probe',
			'option_typeahead': 'probe',
			'typeahead_push': 'a',
		},
	} )

	$eve_testing_conformance( $eve_composite, {
		role: 'listbox',
		attr: {
			'role': 'listbox',
			'tabindex': '-1',
			'aria-activedescendant': null,
			'aria-orientation': 'vertical',
		},
		channels: {
			'focus_select': true,
			'virtual_focus': true,
			'cycle': true,
			'orientation': 'horizontal',
			'active_id': 'x',
		},
	} )

	$eve_testing_collection( {
		make: $ => {
			const view = composite_make( $ )
			view.ids = [ 'apple', 'beet', 'cherry' ]
			return view
		},
		ids: view => view.ids,
		disable: ( view, id, on )=> { view.marks[ id ] = { ...view.marks[ id ], disabled: on } },
		key: ( view, event )=> { view.event_key( event ) },
		active: view => view.active_id(),
		text: ( view, id )=> view.option_typeahead( id ),
	} )

	$mol_test( {

		'composite: roving tabindex marks the single tab stop'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b', 'c' ]
			$mol_assert_equal( view.option_tab_index( 'a' ), 0 )
			$mol_assert_equal( view.option_tab_index( 'b' ), -1 )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.option_tab_index( 'a' ), -1 )
			$mol_assert_equal( view.option_tab_index( 'b' ), 0 )
			$mol_assert_equal( view.option_active( 'b' ), true )
			$mol_assert_equal( view.option_active( 'a' ), false )
		},

		'composite: virtual focus keeps tab stop on container'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b' ]
			view.virtual_focus( true )
			$mol_assert_equal( view.tab_index(), 0 )
			$mol_assert_equal( view.option_tab_index( 'a' ), -1 )
			$mol_assert_equal( view.activedescendant(), view.option_dom_id( 'a' ) )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.activedescendant(), view.option_dom_id( 'b' ) )
		},

		'composite: aria disabled stays in the navigation'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b', 'c' ]
			view.marks = { b: { aria: true } }
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b' )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'c' )
		},

		'composite: focus select follows focus but skips disabled'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b', 'c' ]
			view.focus_select( true )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.selected.join(), 'b' )
			view.marks = { c: { aria: true } }
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'c' )
			$mol_assert_equal( view.selected.join(), 'b' )
			view.active_id( 'a' )
			$mol_assert_equal( view.selected.join(), 'b' )
		},

		'composite: page up and down move by page size'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b', 'c', 'd', 'e' ]
			view.page_size( 2 )
			view.event_key( composite_key( $mol_keyboard_code.pageDown ) )
			$mol_assert_equal( view.active_id(), 'c' )
			view.event_key( composite_key( $mol_keyboard_code.pageDown ) )
			$mol_assert_equal( view.active_id(), 'e' )
			view.event_key( composite_key( $mol_keyboard_code.pageUp ) )
			$mol_assert_equal( view.active_id(), 'c' )
		},

		'composite: cycle wraps around the list'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b' ]
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b' )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b' )
			view.cycle( true )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'a' )
		},

		'composite: typeahead accumulates buffer and cycles same letter'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'bar', 'barb', 'care' ]
			view.event_key( composite_key( $mol_keyboard_code.B ) )
			$mol_assert_equal( view.active_id(), 'barb' )
			view.event_key( composite_key( $mol_keyboard_code.B ) )
			$mol_assert_equal( view.active_id(), 'bar' )
			view.event_key( composite_key( $mol_keyboard_code.C ) )
			$mol_assert_equal( view.active_id(), 'bar' )
		},

		'composite: typeahead starts a new query in a fresh window'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'bar', 'barb', 'care' ]
			view.event_key( composite_key( $mol_keyboard_code.C ) )
			$mol_assert_equal( view.active_id(), 'care' )
		},

		'composite: typeahead prefix narrows the match'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'alpha', 'beta', 'beet' ]
			view.event_key( composite_key( $mol_keyboard_code.B ) )
			$mol_assert_equal( view.active_id(), 'beta' )
			view.event_key( composite_key( $mol_keyboard_code.E ) )
			$mol_assert_equal( view.active_id(), 'beet' )
		},

		'composite: orientation maps the arrow keys'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b' ]
			view.event_key( composite_key( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.active_id(), 'a' )
			view.orientation( 'horizontal' )
			view.event_key( composite_key( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.active_id(), 'b' )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b' )
			$mol_assert_equal( view.aria_orientation(), 'horizontal' )
		},

		'composite: row id drives 2d navigation'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a1', 'a2', 'b1', 'b2' ]
			view.row_of = { a1: 'a', a2: 'a', b1: 'b', b2: 'b' }
			view.orientation( 'both' )
			$mol_assert_equal( view.aria_orientation(), null )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b1' )
			view.event_key( composite_key( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.active_id(), 'b2' )
			view.event_key( composite_key( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'b2' )
			view.event_key( composite_key( $mol_keyboard_code.up ) )
			$mol_assert_equal( view.active_id(), 'a2' )
		},

		'composite: handled keys prevent default'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b' ]
			const event = composite_key( $mol_keyboard_code.down )
			view.event_key( event )
			$mol_assert_equal( event.defaultPrevented, true )
			const other = composite_key( $mol_keyboard_code.enter )
			view.event_key( other )
			$mol_assert_equal( other.defaultPrevented, false )
		},

		'composite: keys are ignored when event already handled'( $ ) {
			const view = composite_make( $ )
			view.ids = [ 'a', 'b' ]
			const event = composite_key( $mol_keyboard_code.down )
			event.preventDefault()
			view.event_key( event )
			$mol_assert_equal( view.active_id(), 'a' )
		},

	} )

}
