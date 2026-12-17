namespace $ {

	// Сюит покрывает добавленные виджетом слоты (`packs`, действие переключения);
	// контрактные `value`/`options`/`option_label`/`event_select` наследованы
	// от `$mol_select` (machinery `$mol_*` не в инвентаре) и гоняются сценариями
	// ниже. `switch_navigate` — реальная навигация документа, сценарий мокает её.
	$eve_testing_props_suite( $eve_identity_select, {
		handlers: [
			'switch_go',
		],
		samples: {
			'switch_name': 'geist',
		},
		skip: {
			'switch_navigate': 'реальная навигация/перезагрузка документа; сценарий ниже мокает её',
		},
	} )

	function identity_select_make( $: $ ) {
		return $eve_testing_make( $eve_identity_select, $ )
	}

	$mol_test( {

		'identity_select: lists brand packs of the bundle'( $ ) {
			const view = identity_select_make( $ )
			$eve_identity_reset()
			try {
				$mol_assert_equal( $eve_testing_channel( view, 'options' )().join(), 'mol,geist,wildberries' )
				$mol_assert_equal( $eve_testing_channel( view, 'option_label' )( 'geist' ), 'Vercel Geist' )
				$mol_assert_equal( $eve_testing_channel( view, 'option_label' )( 'wildberries' ), 'Wildberries' )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity_select: choice pins identity, session is never mixed'( $ ) {
			const view = identity_select_make( $ )
			$eve_identity_reset()
			try {
				// До закрепления сессии выбор работает и пишет бренд сессии.
				$eve_testing_channel( view, 'value' )( 'geist' )
				$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 'geist' )
				$mol_assert_equal( $eve_identity_session_name(), 'geist' )

				// Первый резолв лочит сессию в выбранной идентике.
				$eve_identity_active()

				// Программный контракт остаётся fail-fast.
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

		'identity_select: locked session click becomes explicit switch action'( $ ) {
			// Шаблон действия перекрыт sample-ом: сценарий проверяет сборку
			// «<шаблон> + бренд», не завися от локалей тестового раннера.
			const view = $eve_testing_make( $eve_identity_select, $, {
				switch_text: 'Switch to {brand} →',
			} )
			$eve_identity_reset()
			try {
				$eve_testing_channel( view, 'value' )( 'geist' )
				$eve_identity_active()

				// Клик по опции в живой сессии НЕ валит рендер и НЕ смешивает бренды.
				view.event_select( 'wildberries', $eve_testing_click_event() )
				$mol_assert_equal( $eve_identity_session_name(), 'geist' )
				$mol_assert_equal( $eve_testing_channel( view, 'value' )(), 'geist' )

				// …а даёт явное действие «Переключить на <бренд> →».
				$mol_assert_equal( $eve_testing_channel( view, 'switch_name' )(), 'wildberries' )
				$mol_assert_equal( view.switch_title(), 'Wildberries' )
				$mol_assert_equal( view.switch_label(), 'Switch to Wildberries →' )
				const rows = view.menu_content()
				$mol_assert_equal( rows.some( item => item === view.Switch() ), true )

				// Успешный выбор целевого действия не появляется.
				$eve_testing_channel( view, 'switch_name' )( '' )
				$mol_assert_equal( view.switch_label(), '' )

				// Манифест-safe: мол-локаль при непереведённом ключе возвращает
				// сам ключ — в подписи остаётся имя бренда, не сырой ключ.
				const bare = $eve_testing_make( $eve_identity_select, $, {
					switch_text: '$eve_identity_select_switch_text',
					switch_name: 'wildberries',
				} )
				$mol_assert_equal( bare.switch_label(), 'Wildberries' )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity_select: switch action navigates by state arg link'( $ ) {
			$eve_testing_state_arg_safe( $ )
			const navigated = [] as string[]
			const test = $eve_testing_make( $eve_identity_select, $, {
				switch_navigate: ( href: string )=> { navigated.push( href ) },
			} )
			$eve_identity_reset()
			try {
				const arg = $.$mol_state_arg

				$eve_testing_channel( test, 'switch_name' )( 'wildberries' )

				// Адрес новой сессии строится ссылкой аргументов, не отложенной записью.
				const href = test.switch_href()
				$mol_assert_equal( href, arg.link({ identity: 'wildberries' }) )
				$mol_assert_ok( href.includes( 'identity=wildberries' ) )

				test.switch_go( $eve_testing_click_event() )
				$mol_assert_equal( navigated.join(), href )

				// Путь строго навигационный: канал аргументов не переписан,
				// перезагрузка отдана браузеру по новому адресу.
				$mol_assert_equal( arg.value( 'identity' ), null )
			} finally {
				$eve_identity_reset()
			}
		},

		'identity_select: unknown identity name is rejected'( $ ) {
			const view = identity_select_make( $ )
			$eve_identity_reset()
			try {
				try {
					$eve_testing_channel( view, 'value' )( 'unknown_brand' )
					$mol_fail( new Error( 'Expected $eve_identity_failure' ) )
				} catch( error: any ) {
					$mol_assert_ok( error instanceof $eve_identity_failure )
				}
				$mol_assert_equal( $eve_testing_channel( view, 'switch_name' )(), '' )
			} finally {
				$eve_identity_reset()
			}
		},

	} )

}
