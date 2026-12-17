namespace $ {

	$eve_testing_props_suite( $eve_alert, {
		samples: {
			'message': [ 'Saved!' ],
			'description': [ 'Your changes are live.' ],
			'colors': 'warning',
			'variant': 'soft',
			'enabled': false,
			'direction': 'row',
			'align_items': 'center',
			'justify_content': 'flex-start',
			'gap': '0.5rem',
		},
	} )

	$eve_testing_conformance( $eve_alert, {
		role: 'alert',
		attr: {
			'role': 'alert',
			'eve_alert_with_description': null,
		},
	} )

	$mol_test( {

		'alert: close dismisses the alert'( $ ) {
			const view = $eve_testing_make( $eve_alert, $ )
			$mol_assert_equal( view.enabled(), true )
			view.close( $eve_testing_click_event() )
			$mol_assert_equal( view.enabled(), false )
		},

		'alert: description flag only appears with a description'( $ ) {
			const brief = $eve_testing_make( $eve_alert, $, { message: ()=> [ 'Hi' ] } )
			$eve_testing_dom( brief )
			$mol_assert_equal( $eve_testing_attr( brief, 'eve_alert_with_description' ), null )

			const verbose = $eve_testing_make( $eve_alert, $, {
				message: ()=> [ 'Hi' ],
				description: ()=> [ 'More' ],
			} )
			$eve_testing_dom( verbose )
			$mol_assert_equal( $eve_testing_attr( verbose, 'eve_alert_with_description' ), 'true' )
		},

		'alert: icon follows alert color'( $ ) {
			const success = $eve_testing_make( $eve_alert, $, { colors: ()=> 'success' } )
			$mol_assert_equal( success.Icon() instanceof $mol_icon_check_circle, true )

			const danger = $eve_testing_make( $eve_alert, $, { colors: ()=> 'danger' } )
			$mol_assert_equal( danger.Icon() instanceof $mol_icon_close_circle, true )

			const info = $eve_testing_make( $eve_alert, $, { colors: ()=> 'info' } )
			$mol_assert_equal( info.Icon() instanceof $mol_icon_information, true )
		},

	} )

}
