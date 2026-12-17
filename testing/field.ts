namespace $ {

	export type $eve_testing_field_opts< View extends $mol_view > = {

		/** Fresh field widget instance. */
		make: ( $: $ )=> View

		/** Label / control / description / error parts of the field. */
		label: ( view: View )=> $mol_view
		control: ( view: View )=> $mol_view
		descr: ( view: View )=> $mol_view
		error: ( view: View )=> $mol_view

		/** Contract channels of the field. */
		set_descr: ( view: View, text: string )=> void
		set_error: ( view: View, text: string, visible: boolean )=> void
		set_required: ( view: View, on: boolean )=> void

	}

	/**
	 * Category suite for field widgets (Ariakit Form/Field contract):
	 * label ↔ control id link, `aria-describedby` for description + visible error,
	 * `aria-invalid` only while the error is shown, `aria-required` on the control.
	 */
	export function $eve_testing_field< View extends $mol_view >( opts: $eve_testing_field_opts< View > ) {

		const attr = ( view: View, name: string )=> {
			view.dom_tree()
			return opts.control( view ).dom_node().getAttribute( name )
		}

		$mol_test({

			'field: label is linked to control'( $ ) {
				const view = opts.make( $ )
				view.dom_tree()
				$mol_assert_equal(
					opts.label( view ).dom_node().getAttribute( 'for' ),
					opts.control( view ).dom_node().id,
				)
			},

			'field: describedby lists description and visible error'( $ ) {
				const view = opts.make( $ )
				opts.set_descr( view, 'hint' )
				opts.set_error( view, 'boom', true )
				$mol_assert_equal( attr( view, 'aria-describedby' ), [
					opts.descr( view ).dom_node().id,
					opts.error( view ).dom_node().id,
				].join( ' ' ) )
				opts.set_error( view, '', true )
				$mol_assert_equal( attr( view, 'aria-describedby' ), opts.descr( view ).dom_node().id )
				opts.set_descr( view, '' )
				$mol_assert_equal( attr( view, 'aria-describedby' ), null )
			},

			'field: aria invalid appears only for visible error'( $ ) {
				const view = opts.make( $ )
				$mol_assert_equal( attr( view, 'aria-invalid' ), null )
				opts.set_error( view, 'boom', false )
				$mol_assert_equal( attr( view, 'aria-invalid' ), null )
				opts.set_error( view, 'boom', true )
				$mol_assert_equal( attr( view, 'aria-invalid' ), 'true' )
				opts.set_error( view, '', true )
				$mol_assert_equal( attr( view, 'aria-invalid' ), null )
			},

			'field: required is marked on control'( $ ) {
				const view = opts.make( $ )
				$mol_assert_equal( attr( view, 'aria-required' ), null )
				opts.set_required( view, true )
				$mol_assert_equal( attr( view, 'aria-required' ), 'true' )
			},

		})

	}

}
