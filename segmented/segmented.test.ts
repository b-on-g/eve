namespace $ {

	// Ключевые слоты реестра `option_*( id )` без ключа не читаются
	// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
	$eve_testing_props_suite( $eve_segmented, {
		handlers: [
			'char_of',
			'focus_option',
			'nearest_id',
			'typeahead_push',
			'option_activatable',
			'option_aria_disabled',
			'option_click',
			'option_disabled',
			'option_dom_id',
			'option_index',
			'option_key',
			'option_label',
			'option_navigable',
			'option_row',
			'option_select',
			'option_selected',
			'option_tab_index',
			'option_typeahead',
			'option_value',
		],
		samples: {
			'char_of': 'a',
			'focus_option': 'probe',
			'nearest_id': [],
			'typeahead_push': 'a',
			'option_activatable': 'probe',
			'option_aria_disabled': 'probe',
			'option_click': 'probe',
			'option_disabled': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_key': 'probe',
			'option_label': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_select': 'probe',
			'option_selected': 'probe',
			'option_tab_index': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
			'value': 'home',
			'options': { home: 'Home', profile: 'Profile' },
			'plate_border_radius': '8px',
		},
	} )

	$mol_test( {

		'segmented: option click selects the segment'( $ ) {
			const view = $eve_testing_make( $eve_segmented, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			view.option_click( 'profile', $eve_testing_click_event() )
			$mol_assert_equal( view.value(), 'profile' )
			$mol_assert_equal( view.option_selected( 'profile' ), true )
		},

		'segmented: radiogroup with roving tab stop'( $ ) {
			const view = $eve_testing_make( $eve_segmented, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'role' ), 'radiogroup' )
			$mol_assert_equal( view.option_tab_index( 'home' ), 0 )
			$mol_assert_equal( view.option_tab_index( 'profile' ), -1 )
		},

		'segmented: arrows move and select the segment (radio group semantics)'( $ ) {
			const view = $eve_testing_make( $eve_segmented, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile', settings: 'Settings' } ),
			} )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.active_id(), 'profile' )
			$mol_assert_equal( view.value(), 'profile' )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.left ) )
			$mol_assert_equal( view.value(), 'home' )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.end ) )
			$mol_assert_equal( view.value(), 'settings' )
		},

	} )

}
