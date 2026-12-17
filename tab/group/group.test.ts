namespace $ {

	// Ключевые слоты реестра `option_*( id )` без ключа не читаются
	// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
	// Наследие `$eve_composite` (roving/typeahead) — probe-хелперы по образцу
	// composite.test.ts.
	$eve_testing_props_suite( $eve_tab_group, {
		handlers: [
			'char_of',
			'focus_option',
			'nearest_id',
			'typeahead_push',
			'option_activatable',
			'option_active',
			'option_aria_disabled',
			'option_click',
			'option_controls',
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
		],
		samples: {
			'char_of': 'a',
			'focus_option': 'probe',
			'nearest_id': [],
			'typeahead_push': 'a',
			'option_activatable': 'probe',
			'option_active': 'probe',
			'option_aria_disabled': 'probe',
			'option_click': 'probe',
			'option_controls': 'probe',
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
			'value': 'home',
			'options': { home: 'Home', profile: 'Profile' },
		},
	} )

	$mol_test( {

		'tab_group: option click selects the tab'( $ ) {
			const view = $eve_testing_make( $eve_tab_group, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			view.option_click( 'profile', $eve_testing_click_event() )
			$mol_assert_equal( view.value(), 'profile' )
			$mol_assert_equal( view.option_selected( 'profile' ), true )
			$mol_assert_equal( view.option_selected( 'home' ), false )
			$mol_assert_equal( view.Options().length, 2 )
		},

		'tab_group: roving tab stop and arrows walk the tabs'( $ ) {
			const view = $eve_testing_make( $eve_tab_group, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile', settings: 'Settings' } ),
			} )
			$mol_assert_equal( view.active_id(), 'home' )
			$mol_assert_equal( view.option_tab_index( 'home' ), 0 )
			$mol_assert_equal( view.option_tab_index( 'profile' ), -1 )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.active_id(), 'profile' )
			// Ручная активация (дефолт APG): фокус едет, выбор не следует
			$mol_assert_equal( view.value(), '' )

			view.event_key( $eve_testing_key_event( $mol_keyboard_code.end ) )
			$mol_assert_equal( view.active_id(), 'settings' )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.home ) )
			$mol_assert_equal( view.active_id(), 'home' )
		},

		'tab_group: focus_select makes activation follow the focus'( $ ) {
			const view = $eve_testing_make( $eve_tab_group, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
				focus_select: ()=> true,
			} )
			view.event_key( $eve_testing_key_event( $mol_keyboard_code.right ) )
			$mol_assert_equal( view.value(), 'profile' )
		},

		'tab_group: every tab exposes its aria-controls link'( $ ) {
			const view = $eve_testing_make( $eve_tab_group, $, {
				options: ()=> ({ home: 'Home', profile: 'Profile' } ),
			} )
			$mol_assert_equal( view.option_dom_id( 'home' ), view.Option( 'home' ).dom_id() )
			$mol_assert_equal( view.Option( 'home' ).aria_controls_valid(), view.option_controls( 'home' ) || null )
		},

	} )

}
