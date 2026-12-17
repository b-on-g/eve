namespace $ {

	// Ключевые слоты реестра `option_*( id )` без ключа не читаются
	// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
	$eve_testing_props_suite( $eve_selection_multiple, {
		handlers: [
			'option_activatable',
			'option_aria_disabled',
			'option_click',
			'option_disabled',
			'option_dom_id',
			'option_index',
			'option_indeterminate',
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
			'option_indeterminate': 'probe',
			'option_key': 'probe',
			'option_label': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_selected': 'probe',
			'option_typeahead': 'probe',
			'option_value': 'probe',
			'selected': [ 'x' ],
			'options': { x: 'X', y: 'Y' },
		},
	} )

	$mol_test( {

		'eve_selection_multiple toggles members'( $ ) {

			class App extends $eve_selection_multiple {

				override options() {
					return { x: 'X', y: 'Y' }
				}

			}

			const g = new App()
			g.$ = $

			const ev = new Event( 'click' )

			$mol_assert_equal( g.option_selected( 'x' ), false )
			$mol_assert_equal( g.option_selected( 'y' ), false )

			g.option_click( 'x', ev )
			$mol_assert_equal( g.option_selected( 'x' ), true )
			$mol_assert_equal( g.option_selected( 'y' ), false )

			g.option_click( 'x', ev )
			$mol_assert_equal( g.option_selected( 'x' ), false )

			g.option_click( 'x', ev )
			g.option_click( 'y', ev )
			$mol_assert_equal( g.option_selected( 'x' ), true )
			$mol_assert_equal( g.option_selected( 'y' ), true )

		},

		'selection_multiple: disabled options are skipped'( $ ) {

			class App extends $eve_selection_multiple {

				override options() {
					return { x: 'X', y: 'Y' }
				}

				override option_disabled( id: string ) {
					return id === 'x'
				}

			}

			const g = new App()
			g.$ = $

			g.option_click( 'x', new Event( 'click' ) )
			$mol_assert_equal( g.option_selected( 'x' ), false )

			g.option_click( 'y', new Event( 'click' ) )
			$mol_assert_equal( g.option_selected( 'y' ), true )

		},

	} )

}
