namespace $ {

	function popper_make( $: $ ) {

		// Класс-тест создаётся при прогоне: impl-класс переписывает
		// `$.$eve_popper` после eval-модуля тестов в бандле.
		class $eve_popper_test extends $eve_popper {

			veto = false

			override hide_request( next?: Event ) {
				super.hide_request( next )
				if( this.veto && next ) next.preventDefault()
			}

		}

		const view = new $eve_popper_test()
		view.$ = $
		return view
	}

	const anchor: $eve_popper_rect = { left: 100, top: 100, width: 50, height: 20 }
	const content: $eve_popper_rect = { left: 0, top: 0, width: 80, height: 40 }
	const viewport: $eve_popper_rect = { left: 0, top: 0, width: 800, height: 600 }

	$eve_testing_conformance( $eve_popper, {
		channels: {
			'gutter': 4,
			'shift': 2,
			'flip': false,
			'same_width': true,
		},
	} )

	$eve_testing_overlay( {
		make: popper_make,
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

		'popper: places below with gutter and centered align'( $ ) {
			const pos = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'bottom' } )
			$mol_assert_equal( pos.placement, 'bottom' )
			$mol_assert_equal( pos.y, 128 )
			$mol_assert_equal( pos.x, 85 )
		},

		'popper: align start and end hug the anchor'( $ ) {
			const start = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'bottom-start' } )
			const end = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'bottom-end' } )
			$mol_assert_equal( start.x, 100 )
			$mol_assert_equal( end.x, 70 )
			$mol_assert_equal( start.placement, 'bottom-start' )
		},

		'popper: side placements measure along the other axis'( $ ) {
			const right = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'right' } )
			$mol_assert_equal( right.x, 158 )
			$mol_assert_equal( right.y, 90 )
			const left = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'left-start' } )
			$mol_assert_equal( left.x, 12 )
			$mol_assert_equal( left.y, 100 )
		},

		'popper: shift moves along the anchor'( $ ) {
			const pos = $eve_popper_place( anchor, content, viewport, { gutter: 8, shift: 10, placement: 'bottom-start' } )
			$mol_assert_equal( pos.x, 110 )
			$mol_assert_equal( pos.y, 128 )
		},

		'popper: flips when the side is too tight'( $ ) {
			const near_bottom: $eve_popper_rect = { left: 100, top: 250, width: 50, height: 20 }
			const tall: $eve_popper_rect = { left: 0, top: 0, width: 80, height: 100 }
			const small: $eve_popper_rect = { left: 0, top: 0, width: 800, height: 300 }

			const pos = $eve_popper_place( near_bottom, tall, small, { gutter: 8, placement: 'bottom' } )
			$mol_assert_equal( pos.placement, 'top' )
			$mol_assert_equal( pos.y, 142 )

			const held = $eve_popper_place( near_bottom, tall, small, { gutter: 8, placement: 'bottom', flip: false } )
			$mol_assert_equal( held.placement, 'bottom' )
		},

		'popper: same width takes the anchor width'( $ ) {
			const pos = $eve_popper_place( anchor, content, viewport, {
				gutter: 8,
				placement: 'bottom-end',
				same_width: true,
			} )
			$mol_assert_equal( pos.width, 50 )
			$mol_assert_equal( pos.x, 100 )
			$mol_assert_equal( pos.anchor_width, 50 )
		},

		'popper: metrics expose available space per side'( $ ) {
			const below = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'bottom' } )
			$mol_assert_equal( below.available_height, 472 )
			$mol_assert_equal( below.available_width, 800 )

			const above = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'top' } )
			$mol_assert_equal( above.available_height, 92 )

			const right = $eve_popper_place( anchor, content, viewport, { gutter: 8, placement: 'right' } )
			$mol_assert_equal( right.available_width, 642 )
			$mol_assert_equal( right.available_height, 600 )
		},

		'popper: wild rects do not throw'( $ ) {
			const zero = $eve_popper_place(
				{ left: 0, top: 0, width: 0, height: 0 },
				{ left: 0, top: 0, width: 0, height: 0 },
				{ left: 0, top: 0, width: 0, height: 0 },
			)
			$mol_assert_equal( zero.placement, 'bottom' )
			$mol_assert_equal( Number.isFinite( zero.x + zero.y ), true )
		},

		'popper: css metrics are published as variables'( $ ) {
			const view = popper_make( $ )
			const style = view.style() as Record< string, string >
			$mol_assert_equal( style[ '--eve_popper_anchor_width' ].endsWith( 'px' ), true )
			$mol_assert_equal( style[ '--eve_popper_available_width' ].endsWith( 'px' ), true )
			$mol_assert_equal( style[ '--eve_popper_available_height' ].endsWith( 'px' ), true )
		},

	} )

	// После сценариев: `show`/`toggle`-диспетчеры suite открывают уровень в
	// глобальном `$eve_dismissable_stack` — сценарии overlay-сьюты должны идти
	// до этой помехи (порядок регистрации = порядок прогона).
	$eve_testing_props_suite( $eve_popper, {
		samples: {
			'placement': 'top',
			'gutter': 4,
			'shift': 2,
			'flip': false,
			'same_width': true,
			// Теневые значения: голый вызов двигает глобальный стек уровней.
			'level_open': true,
			'level_close': true,
		},
	} )

}
