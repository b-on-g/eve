namespace $ {

	// API пагинации живёт на $$-слое и отсутствует в сгенерированном $-d.ts —
	// в сценариях ниже гоняем её через локальный тип.
	type $eve_pagination_api = {
		page( next?: number ): number
		page_count( next?: number ): number
		prev_disabled(): boolean
		next_disabled(): boolean
		prev_click( event?: Event ): void
		next_click( event?: Event ): void
	}

	$eve_testing_props_suite( $eve_pagination, {
		samples: {
			'pagination_label': 'Pages',
			'page': 1,
			'page_count': 3,
			'page_click': '2',
			'prev_label': 'Previous',
			'next_label': 'Next',
		},
	} )

	$mol_test( {

		'pagination: page stays within bounds'( $ ) {
			const view = $eve_testing_make( $eve_pagination, $, { page_count: ()=> 3 } ) as unknown as $eve_pagination_api
			const channel = ( next?: number )=> view.page( next )
			channel( 2 )
			$mol_assert_equal( channel(), 2 )
			channel( 99 )
			$mol_assert_equal( channel(), 3 )
			channel( -5 )
			$mol_assert_equal( channel(), 1 )
		},

		'pagination: prev and next walk the pages'( $ ) {
			const view = $eve_testing_make( $eve_pagination, $, { page_count: ()=> 3 } ) as unknown as $eve_pagination_api
			view.page( 2 )
			view.prev_click( $eve_testing_click_event() )
			$mol_assert_equal( view.page(), 1 )
			$mol_assert_equal( view.prev_disabled(), true )
			view.prev_click( $eve_testing_click_event() )
			$mol_assert_equal( view.page(), 1 )
			view.next_click( $eve_testing_click_event() )
			$mol_assert_equal( view.page(), 2 )
		},

	} )

}
