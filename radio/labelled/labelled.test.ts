namespace $ {

	class $eve_radio_labelled_test extends $eve_radio_labelled {

		name_text = ''
		value_text = ''
		label_text = ''

		override name() {
			return this.name_text
		}

		override value() {
			return this.value_text
		}

		override label() {
			return this.label_text
		}

	}

	function labelled_make( $: $ ) {
		const view = new $eve_radio_labelled_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_radio_labelled, {
		samples: {
			'label': 'English',
			'name': 'lang',
			'value': 'en',
			'checked': true,
		},
	} )

	$mol_test( {

		'radio labelled: label is linked to the radio input'( $ ) {
			const view = labelled_make( $ )
			$eve_testing_dom( view )
			$mol_assert_equal( view.radio_id(), view.Radio().Input().dom_node().id )
			$mol_assert_equal( $eve_testing_attr( view, 'for' ), view.radio_id() )
		},

		'radio labelled: label slot feeds the text slot'( $ ) {
			const view = labelled_make( $ )
			view.label_text = 'English'
			$mol_assert_equal( view.Label().content(), 'English' )
		},

		'radio labelled: checked and disabled mirror into the radio'( $ ) {
			const view = labelled_make( $ )
			view.name_text = 'lang'
			view.value_text = 'en'
			view.checked( true )
			view.disabled( true )
			$mol_assert_equal( view.Radio().checked(), true )
			$mol_assert_equal( view.Radio().disabled(), true )
			$mol_assert_equal( view.Radio().value(), 'en' )
		},

	} )

}
