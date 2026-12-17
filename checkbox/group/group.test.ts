namespace $ {

	class $eve_checkbox_group_test extends $eve_checkbox_group {

		override options() {
			return { a: 'Apple', b: 'Banana' }
		}

		override option_indeterminate( id: string ) {
			return id === 'a'
		}

		override option_disabled( id: string ) {
			return id === 'b'
		}

	}

	function group_make( $: $ ) {
		const view = new $eve_checkbox_group_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_checkbox_group, {
		samples: {
			'group_aria_label': 'Toppings',
			'selected': [ 'a' ],
			'options': { a: 'Apple' },
			'option_activatable': 'probe',
			'option_disabled': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_indeterminate': 'probe',
			'option_label': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_selected': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
		},
		// Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ):
		// гоняются как диспетчеры пункта с probe-ключом.
		handlers: [
			'option_activatable',
			'option_disabled',
			'option_dom_id',
			'option_index',
			'option_indeterminate',
			'option_label',
			'option_navigable',
			'option_row',
			'option_selected',
			'option_typeahead',
			'option_value',
		],
	} )

	$eve_testing_conformance( $eve_checkbox_group, {
		role: 'group',
		attr: {
			'role': 'group',
			'aria-label': 'Options',
		},
		channels: {
			'selected': [ 'a' ],
		},
	} )

	$mol_test( {

		'checkbox group: options are rendered from the registry'( $ ) {
			const view = group_make( $ )
			$mol_assert_equal( view.option_ids().join(), 'a,b' )
			$mol_assert_equal( view.Options().length, 2 )
			$mol_assert_equal( view.Option( 'a' ).label(), 'Apple' )
			$mol_assert_equal( view.Option( 'b' ).label(), 'Banana' )
		},

		'checkbox group: option click toggles membership in selected'( $ ) {
			const view = group_make( $ )
			view.option_click( 'a', $eve_testing_click_event() )
			$mol_assert_equal( $eve_testing_channel( view, 'selected' )().join(), 'a' )
			view.option_click( 'a', $eve_testing_click_event() )
			$mol_assert_equal( $eve_testing_channel( view, 'selected' )().join(), '' )
		},

		'checkbox group: disabled option click is ignored'( $ ) {
			const view = group_make( $ )
			view.option_click( 'b', $eve_testing_click_event() )
			$mol_assert_equal( $eve_testing_channel( view, 'selected' )().join(), '' )
		},

		'checkbox group: mixed and disabled flow into option checkboxes'( $ ) {
			const view = group_make( $ )
			$mol_assert_equal( view.Option( 'a' ).indeterminate(), true )
			$mol_assert_equal( view.Option( 'a' ).Checkbox().aria_checked(), 'mixed' )
			$mol_assert_equal( view.Option( 'b' ).disabled(), true )
		},

		'checkbox group: aria label is settable data'( $ ) {
			const view = group_make( $ )
			view.group_aria_label( 'Toppings' )
			$eve_testing_dom( view )
			$mol_assert_equal( $eve_testing_attr( view, 'aria-label' ), 'Toppings' )
		},

	} )

}
