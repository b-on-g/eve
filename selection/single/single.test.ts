namespace $ {

	// Ключевые слоты реестра `option_*( id )` без ключа не читаются
	// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом,
	// как в collection.test.ts; семантика ниже — с настоящими ключами и событиями.
	// Наследие `$eve_composite` (roving/typeahead) — probe-хелперы по образцу
	// composite.test.ts.
	$eve_testing_props_suite( $eve_selection_single, {
		handlers: [
			'char_of',
			'focus_option',
			'nearest_id',
			'option_activatable',
			'option_active',
			'option_aria_disabled',
			'option_click',
			'option_disabled',
			'option_dom_id',
			'option_index',
			'option_key',
			'option_navigable',
			'option_row',
			'option_select',
			'option_selected',
			'option_tab_index',
			'option_typeahead',
			'option_value',
			'typeahead_push',
		],
		samples: {
			'char_of': 'a',
			'focus_option': 'probe',
			'nearest_id': [],
			'option_activatable': 'probe',
			'option_active': 'probe',
			'option_aria_disabled': 'probe',
			'option_click': 'probe',
			'option_disabled': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_key': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_select': 'probe',
			'option_selected': 'probe',
			'option_tab_index': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
			'typeahead_push': 'a',
			'value': 'home',
			'options': { home: 'Home', profile: 'Profile' },
		},
	} )

	$mol_test( {

		'selection_single: click selects exactly one option'( $ ) {
			const view = $eve_testing_make( $eve_selection_single, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			view.option_click( 'home', $eve_testing_click_event() )
			view.option_click( 'profile', $eve_testing_click_event() )
			$mol_assert_equal( view.value(), 'profile' )
			$mol_assert_equal( view.option_selected( 'home' ), false )
			$mol_assert_equal( view.option_selected( 'profile' ), true )
		},

		'selection_single: click without event is ignored'( $ ) {
			const view = $eve_testing_make( $eve_selection_single, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			view.option_click( 'home' )
			$mol_assert_equal( view.value(), '' )
		},

		'selection_single: arrows walk the roving tab stop'( $ ) {
			const view = $eve_testing_make( $eve_selection_single, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile', settings: 'Settings' } ),
			} )
			$mol_assert_equal( view.active_id(), 'home' )
			$mol_assert_equal( view.option_tab_index( 'home' ), 0 )
			$mol_assert_equal( view.option_tab_index( 'profile' ), -1 )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'profile' )
			$mol_assert_equal( view.option_tab_index( 'profile' ), 0 )
			$mol_assert_equal( view.option_tab_index( 'home' ), -1 )

			// Без focus_select фокус двигается, значение не меняется
			$mol_assert_equal( view.value(), '' )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.end ) )
			$mol_assert_equal( view.active_id(), 'settings' )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.home ) )
			$mol_assert_equal( view.active_id(), 'home' )
		},

		'selection_single: focus_select makes the choice follow the focus'( $ ) {
			const view = $eve_testing_make( $eve_selection_single, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
				focus_select: ()=> true,
			} )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.down ) )
			$mol_assert_equal( view.active_id(), 'profile' )
			$mol_assert_equal( view.value(), 'profile' )
		},

		'selection_single: typeahead finds the next matching option'( $ ) {
			const view = $eve_testing_make( $eve_selection_single, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile', settings: 'Settings' } ),
			} )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.S ) )
			$mol_assert_equal( view.active_id(), 'settings' )
		},

	} )

}
