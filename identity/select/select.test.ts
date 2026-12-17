namespace $ {

	// Сюит покрывает добавленные виджетом слоты (`packs`); контрактные
	// `value`/`options`/`option_label` наследованы от `$mol_select` и живут
	// в сценариях ниже — `value` ещё и лочит сессию бренда.
	$eve_testing_props_suite( $eve_identity_select )

	$mol_test( {

		'identity_select: lists brand packs of the bundle'( $ ) {
			const view = $eve_testing_make( $eve_identity_select, $ )
			$eve_identity_reset()
			try {
				$mol_assert_equal( $eve_testing_channel( view, 'options' )().join(), 'mol,geist,wildberries' )
				$mol_assert_equal( $eve_testing_channel( view, 'option_label' )( 'geist' ), 'Vercel Geist' )
				$mol_assert_equal( $eve_testing_channel( view, 'option_label' )( 'wildberries' ), 'Wildberries' )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity_select: choice pins identity, locked session switch fails'( $ ) {
			const view = $eve_testing_make( $eve_identity_select, $ )
			$eve_identity_reset()
			try {
				// До закрепления сессии выбор работает и пишет бренд сессии.
				$eve_testing_channel( view, 'value' )( 'geist' )
				$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 'geist' )
				$mol_assert_equal( $eve_identity_session_name(), 'geist' )

				// Первый рендере-резолв лочит сессию в выбранной идентике.
				$eve_identity_active()
				try {
					$eve_testing_channel( view, 'value' )( 'wildberries' )
					$mol_fail( new Error( 'Expected $eve_identity_failure' ) )
				} catch( error: any ) {
					$mol_assert_ok( error instanceof $eve_identity_failure )
				}
				$mol_assert_equal( $eve_identity_session_name(), 'geist' )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity_select: unknown identity name is rejected'( $ ) {
			const view = $eve_testing_make( $eve_identity_select, $ )
			$eve_identity_reset()
			try {
				try {
					$eve_testing_channel( view, 'value' )( 'unknown_brand' )
					$mol_fail( new Error( 'Expected $eve_identity_failure' ) )
				} catch( error: any ) {
					$mol_assert_ok( error instanceof $eve_identity_failure )
				}
			} finally {
				$eve_identity_reset()
			}
		},

	} )

}
