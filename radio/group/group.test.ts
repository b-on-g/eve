namespace $ {

	class $eve_radio_group_test extends $eve_radio_group {

		override options() {
			return { a: 'Apple', b: 'Banana' }
		}

	}

	function group_make( $: $ ) {
		const view = new $eve_radio_group_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_radio_group, {
		samples: {
			'group_name': 'lang',
			'value': 'a',
			'options': { a: 'Apple' },
			'char_of': 'a',
			'focus_option': 'probe',
			'nearest_id': [],
			'typeahead_push': 'a',
			'option_activatable': 'probe',
			'option_active': 'probe',
			'option_aria_disabled': 'probe',
			'option_disabled': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_label': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_select': 'probe',
			'option_selected': 'probe',
			'option_tab_index': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
		},
		// Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ) и
		// probe-хелперы наследия `$eve_composite`: гоняются как диспетчеры пункта
		// с probe-ключом.
		handlers: [
			'char_of',
			'focus_option',
			'nearest_id',
			'typeahead_push',
			'option_activatable',
			'option_active',
			'option_aria_disabled',
			'option_disabled',
			'option_dom_id',
			'option_index',
			'option_label',
			'option_navigable',
			'option_row',
			'option_select',
			'option_selected',
			'option_tab_index',
			'option_typeahead',
			'option_value',
		],
	} )

	$eve_testing_conformance( $eve_radio_group, {
		role: 'radiogroup',
		attr: {
			'role': 'radiogroup',
		},
		channels: {
			'value': 'b',
		},
	} )

	$mol_test( {

		'radio group: options are rendered from the registry'( $ ) {
			const view = group_make( $ )
			$mol_assert_equal( view.option_ids().join(), 'a,b' )
			$mol_assert_equal( view.Options().length, 2 )
			$mol_assert_equal( view.Option( 'a' ).label(), 'Apple' )
			$mol_assert_equal( view.Option( 'b' ).label(), 'Banana' )
		},

		'radio group: option click selects the single value'( $ ) {
			const view = group_make( $ )
			view.option_click( 'a', $eve_testing_click_event() )
			$mol_assert_equal( view.value(), 'a' )
			view.option_click( 'b', $eve_testing_click_event() )
			$mol_assert_equal( view.value(), 'b' )
		},

		'radio group: group name is bound to every option'( $ ) {
			const view = group_make( $ )
			$eve_testing_channel( view, 'group_name' )( 'lang' )
			$mol_assert_equal( view.Option( 'a' ).Radio().name(), 'lang' )
			$mol_assert_equal( view.Option( 'b' ).Radio().name(), 'lang' )
		},

		'radio group: selected option is checked and mirror-less others stay off'( $ ) {
			const view = group_make( $ )
			view.value( 'b' )
			$mol_assert_equal( view.option_selected( 'b' ), true )
			$mol_assert_equal( view.Option( 'b' ).checked(), true )
			$mol_assert_equal( view.Option( 'a' ).checked(), false )
		},

		'radio group: composite keyboard stays out of native radios'( $ ) {
			const view = group_make( $ )
			const events = view.event() as Record< string, unknown >
			$mol_assert_equal( events[ 'keydown' ] ?? null, null )
		},

	} )

}
