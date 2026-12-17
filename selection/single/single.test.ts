namespace $ {

	// Ключевые слоты реестра `option_*( id )` без ключа не читаются
	// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом,
	// как в collection.test.ts; семантика ниже — с настоящими ключами и событиями.
	$eve_testing_props_suite( $eve_selection_single, {
		handlers: [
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
			'option_selected',
			'option_typeahead',
			'option_value',
		],
		samples: {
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
			'option_selected': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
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

	} )

}
