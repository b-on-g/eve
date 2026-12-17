namespace $ {

	function dismissable_make( $: $ ) {

		// Класс-тест создаётся при прогоне: impl-класс переписывает
		// `$.$eve_dismissable` после eval-модуля тестов в бандле.
		class $eve_dismissable_test extends $eve_dismissable {

			veto = false
			log = [] as Event[]

			override hide_request( next?: Event ) {
				if( next ) this.log.push( next )
				super.hide_request( next )
				if( this.veto && next ) next.preventDefault()
			}

		}

		const view = new $eve_dismissable_test()
		view.$ = $
		return view
	}

	$eve_testing_conformance( $eve_dismissable, {
		channels: {
			// `showed` не в round-trip: запись открывает уровень в синглтон-стеке,
			// conformance не закрывает его. Показ/скрытие покрыт $eve_testing_overlay.
			'modal': true,
			'focus_return': false,
		},
	} )

	$eve_testing_overlay( {
		make: dismissable_make,
		showed: view => view.showed(),
		show: view => { view.show() },
		hide: ( view, event )=> { view.hide( event ) },
		key_down: ( view, event )=> { view.event_key_down( event ) },
		outside: ( view, event )=> { view.interact_outside( event ) },
		veto: ( view, on )=> { view.veto = on },
		outside_option: ( view, on )=> { view.hide_on_outside_click( on ) },
		presence: view => view.presence(),
		presence_end: view => { view.presence_end() },
		focus_return: ( view, trigger )=> { view.trigger( trigger ) },
	} )

	$mol_test( {

		'dismissable: stack keeps open order'( $ ) {
			const bottom = dismissable_make( $ )
			const top = dismissable_make( $ )

			bottom.show()
			$mol_assert_equal( $eve_dismissable_stack.top(), bottom )
			$mol_assert_equal( bottom.level_top(), true )

			top.show()
			$mol_assert_equal( $eve_dismissable_stack.top(), top )
			$mol_assert_equal( top.level_top(), true )
			$mol_assert_equal( bottom.level_top(), false )
			$mol_assert_equal( $eve_dismissable_stack.above( bottom ).length, 1 )

			top.hide()
			$mol_assert_equal( $eve_dismissable_stack.top(), bottom )
			bottom.hide()
			$mol_assert_equal( $eve_dismissable_stack.top(), null )
		},

		'dismissable: outside clicks close only top level'( $ ) {
			const doc = $mol_dom_context.document
			const bottom = dismissable_make( $ )
			const top = dismissable_make( $ )
			doc.body.appendChild( bottom.dom_tree() )
			doc.body.appendChild( top.dom_tree() )

			bottom.hide_on_outside_click( true )
			top.hide_on_outside_click( true )
			bottom.show()
			top.show()

			$eve_dismissable_stack.outside( $eve_testing_click_event() )
			$mol_assert_equal( top.showed(), false )
			$mol_assert_equal( bottom.showed(), true )

			$eve_dismissable_stack.outside( $eve_testing_click_event() )
			$mol_assert_equal( bottom.showed(), false )

			bottom.dom_node().remove()
			top.dom_node().remove()
		},

		'dismissable: click inside own node is not outside'( $ ) {
			const doc = $mol_dom_context.document
			const view = dismissable_make( $ )
			const node = view.dom_tree()
			doc.body.appendChild( node )

			view.hide_on_outside_click( true )
			view.show()

			const inside = $eve_testing_click_event()
			node.dispatchEvent( inside )
			view.interact_outside( inside )
			$mol_assert_equal( view.showed(), true )

			view.hide()
			node.remove()
		},

		'dismissable: modal marks outside inert'( $ ) {
			const doc = $mol_dom_context.document
			const view = dismissable_make( $ )
			const node = view.dom_tree()
			const sibling = doc.createElement( 'div' )
			doc.body.appendChild( node )
			doc.body.appendChild( sibling )

			view.modal( true )
			view.show()
			$mol_assert_equal( sibling.hasAttribute( 'inert' ), true )
			$mol_assert_equal( node.hasAttribute( 'inert' ), false )

			view.hide()
			$mol_assert_equal( sibling.hasAttribute( 'inert' ), false )

			node.remove()
			sibling.remove()
		},

		'dismissable: focus return is switchable'( $ ) {
			const doc = $mol_dom_context.document
			const view = dismissable_make( $ )
			const node = view.dom_tree()
			doc.body.appendChild( node )

			const trigger = doc.createElement( 'button' )
			doc.body.appendChild( trigger )
			trigger.focus()

			view.focus_return( false )
			view.trigger( trigger )
			view.show()

			const other = doc.createElement( 'button' )
			doc.body.appendChild( other )
			other.focus()

			view.hide()
			$mol_assert_equal( doc.activeElement, other )

			trigger.remove()
			other.remove()
			node.remove()
		},

	} )

	// После сценариев: `show`/`toggle`-диспетчеры suite открывают уровень в
	// глобальном `$eve_dismissable_stack` — сценарии выше проверяют стек на
	// пустоте и должны идти до этой помехи (порядок регистрации = порядок прогона).
	$eve_testing_props_suite( $eve_dismissable, {
		samples: {
			// Теневые значения: голый вызов диспетчеров `show`/`hide`/`toggle`
			// двигает глобальный стек уровней — поведение покрыто сценариями выше.
			'modal': true,
			'focus_return': true,
		},
	} )

}
