namespace $ {

	class $eve_checkbox_group_labelled_test extends $eve_checkbox_group_labelled {

		label_text = ''

		override label() {
			return this.label_text
		}

	}

	function labelled_make( $: $ ) {
		const view = new $eve_checkbox_group_labelled_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_checkbox_group_labelled, {
		samples: {
			'label': 'Toggle me',
			'checked': true,
			'size': 's',
		},
	} )

	// `$eve_testing_toggle` тут не уместен: строка группы сознательно не переключает
	// себя сама (`click_toggle? false`) — клик делегируется диспетчеру `option_click`,
	// выбор двигает группа (см. checkbox/group/group.test.ts).
	$mol_test( {

		'checkbox group labelled: click delegates to the option_click dispatcher'( $ ) {
			const view = labelled_make( $ )
			const event = $eve_testing_click_event()
			view.Checkbox().event_click( event )
			$mol_assert_equal( $eve_testing_channel( view, 'option_click' )(), event )
			$mol_assert_equal( view.checked(), false )
		},

		'checkbox group labelled: label slot feeds the text slot'( $ ) {
			const view = labelled_make( $ )
			view.label_text = 'Banana'
			$mol_assert_equal( view.Label().content(), 'Banana' )
		},

		'checkbox group labelled: checkbox mirrors the row channels'( $ ) {
			const view = labelled_make( $ )
			view.checked( true )
			view.disabled( true )
			$mol_assert_equal( view.Checkbox().checked(), true )
			$mol_assert_equal( view.Checkbox().disabled(), true )
		},

		'checkbox group labelled: disabled row click is canceled'( $ ) {
			const view = labelled_make( $ )
			view.disabled( true )
			const event = $eve_testing_click_event()
			view.click( event )
			$mol_assert_equal( event.defaultPrevented, true )
		},

	} )

}
