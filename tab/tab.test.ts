namespace $ {

	$eve_testing_props_suite( $eve_tab, {
		samples: {
			'label': 'Tab',
			'selected': true,
			'tab_colors': 'low',
		},
	} )

	$mol_test( {

		'tab: selection mirrors into aria and eve_selected'( $ ) {
			const on = $eve_testing_make( $eve_tab, $, {
				label: ()=> 'Tab',
				selected: ()=> true,
			} )
			$eve_testing_dom( on )
			$mol_assert_equal( $eve_testing_attr( on, 'aria-checked' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( on, 'aria-selected' ), 'true' )
			$mol_assert_equal( $eve_testing_attr( on, 'eve_selected' ), 'true' )

			const off = $eve_testing_make( $eve_tab, $, {
				label: ()=> 'Tab',
				selected: ()=> false,
			} )
			$eve_testing_dom( off )
			$mol_assert_equal( $eve_testing_attr( off, 'aria-checked' ), 'false' )
			$mol_assert_equal( $eve_testing_attr( off, 'eve_selected' ), null )
		},

	} )

}
