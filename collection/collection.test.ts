namespace $ {

	class $eve_collection_test extends $eve_collection {

		ids = [] as string[]
		marks = {} as Record< string, {
			key?: string
			text?: string
			row?: string
			disabled?: boolean
			aria?: boolean
		}>

		override option_ids() {
			return this.ids
		}

		override option_key( id: string ) {
			return this.marks[ id ]?.key ?? id
		}

		override option_typeahead( id: string ) {
			return this.marks[ id ]?.text ?? this.option_key( id )
		}

		override option_row( id: string ) {
			return this.marks[ id ]?.row ?? ''
		}

		override option_disabled( id: string ) {
			return this.marks[ id ]?.disabled ?? false
		}

		override option_aria_disabled( id: string ) {
			return this.marks[ id ]?.aria ?? false
		}

	}

	function collection_make( $: $ ) {
		const view = new $eve_collection_test()
		view.$ = $
		return view
	}

	$eve_testing_props_suite( $eve_collection, {
		// Ключевые слоты реестра: `option_*( id )` без ключа не читаются
		// ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
		handlers: [
			'option_activatable',
			'option_dom_id',
			'option_index',
			'option_navigable',
			'option_row',
			'option_typeahead',
		],
		samples: {
			'option_activatable': 'probe',
			'option_dom_id': 'probe',
			'option_index': 'probe',
			'option_navigable': 'probe',
			'option_row': 'probe',
			'option_typeahead': 'probe',
		},
	} )

	$eve_testing_conformance( $eve_collection )

	$mol_test( {

		'collection: option ids keep dom order'( $ ) {
			const view = collection_make( $ )
			view.ids = [ 'b', 'a', 'c' ]
			$mol_assert_equal( view.option_ids().join(), 'b,a,c' )
			$mol_assert_equal( view.option_first(), 'b' )
			$mol_assert_equal( view.option_last(), 'c' )
			$mol_assert_equal( view.option_index( 'a' ), 1 )
			$mol_assert_equal( view.option_index( 'z' ), -1 )
			$mol_assert_equal( view.option_ids()[ 2 ], 'c' )
		},

		'collection: key falls back to id'( $ ) {
			const view = collection_make( $ )
			view.ids = [ 'a', 'b' ]
			view.marks = { b: { key: 'beta' } }
			$mol_assert_equal( view.option_key( 'a' ), 'a' )
			$mol_assert_equal( view.option_key( 'b' ), 'beta' )
		},

		'collection: disabled is skipped while aria disabled stays'( $ ) {
			const view = collection_make( $ )
			view.ids = [ 'a', 'b', 'c' ]
			view.marks = {
				a: { disabled: true },
				b: { aria: true },
			}

			$mol_assert_equal( view.option_navigable( 'a' ), false )
			$mol_assert_equal( view.option_activatable( 'a' ), false )
			$mol_assert_equal( view.option_navigable( 'b' ), true )
			$mol_assert_equal( view.option_activatable( 'b' ), false )
			$mol_assert_equal( view.option_navigable( 'c' ), true )
			$mol_assert_equal( view.option_activatable( 'c' ), true )
		},

		'collection: typeahead text falls back to key'( $ ) {
			const view = collection_make( $ )
			view.ids = [ 'a', 'b' ]
			view.marks = { b: { key: 'beta', text: 'Be' } }
			$mol_assert_equal( view.option_typeahead( 'a' ), 'a' )
			$mol_assert_equal( view.option_typeahead( 'b' ), 'Be' )
		},

		'collection: option dom id is derived from key space'( $ ) {
			const view = collection_make( $ )
			view.ids = [ 'a', 'b' ]
			$mol_assert_equal( view.dom_node().id, view.dom_id() )
			$mol_assert_equal( view.option_dom_id( 'a' ), `${ view.dom_id() }/a` )
			$mol_assert_equal( view.option_dom_id( 'a' ) !== view.option_dom_id( 'b' ), true )
		},

		'collection: selection single adopts the registry'( $ ) {

			class Group extends $eve_selection_single {
				override options() {
					return { x: 'X', y: 'Y' }
				}
			}

			const view = new Group()
			view.$ = $

			$mol_assert_equal( view.option_ids().join(), 'x,y' )
			$mol_assert_equal( view.option_index( 'y' ), 1 )
			$mol_assert_equal( view.option_first(), 'x' )
			$mol_assert_equal( view.option_navigable( 'x' ), true )
			$mol_assert_equal( view.option_activatable( 'x' ), true )
			$mol_assert_equal( view.option_typeahead( 'y' ), 'Y' )

		},

	} )

}
