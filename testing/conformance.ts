namespace $ {

	export type $eve_testing_conformance_opts = {

		/** ARIA role expected on the root node. */
		role?: string

		/** Exact root attribute values after render, null means attribute must be absent. */
		attr?: Record< string, string | null >

		/** Mutable channels, key is channel name, value is a value that must round trip. */
		channels?: Record< string, unknown >

		/** Names of generated tests to skip. */
		skip?: string[]

	}

	/**
	 * Shared contract suite for every Eve widget: one call per component,
	 * adopted from Fluent `isConformant` / MUI `describeConformance`.
	 */
	export function $eve_testing_conformance( klass: typeof $mol_view, opts: $eve_testing_conformance_opts = {} ) {

		const skip = opts.skip ?? []

		const cases: Record< string, ( $: $ )=> void > = {

			'conformance: single dom node'( $ ) {
				const view = $eve_testing_make( klass, $ )
				const node = $eve_testing_dom( view )
				$mol_assert_equal( node, view.dom_node() )
				$mol_assert_equal( node.nodeType, 1 )
			},

			'conformance: attr factory maps to dom'( $ ) {
				const view = $eve_testing_make( klass, $ )
				const node = $eve_testing_dom( view )
				const attrs = view.attr() as Record< string, unknown >
				for( const name in attrs ) {
					const value = attrs[ name ]
					if( value === undefined ) continue
					if( value === false || value === null ) {
						$mol_assert_equal( node.getAttribute( name ), null )
					} else {
						$mol_assert_equal( node.getAttribute( name ), String( value ) )
					}
				}
			},

			'conformance: expected root attributes'( $ ) {
				const view = $eve_testing_make( klass, $ )
				$eve_testing_dom( view )
				const expected = opts.attr ?? {}
				for( const name in expected ) {
					$mol_assert_equal( $eve_testing_attr( view, name ), expected[ name ] )
				}
			},

			'conformance: role semantic'( $ ) {
				if( !opts.role ) return
				const view = $eve_testing_make( klass, $ )
				$eve_testing_dom( view )
				$mol_assert_equal( $eve_testing_attr( view, 'role' ), opts.role )
			},

			'conformance: channels round trip'( $ ) {
				const channels = opts.channels ?? {}
				for( const name in channels ) {
					const view = $eve_testing_make( klass, $ )
					const channel = $eve_testing_channel( view, name )
					channel( channels[ name ] )
					$mol_assert_equal( channel(), channels[ name ] )
				}
			},

			'conformance: content without holes'( $ ) {
				const view = $eve_testing_make( klass, $ )
				$mol_assert_equal( view.sub().some( item => item === undefined ), false )
			},

		}

		for( const name in cases ) {
			if( skip.includes( name ) ) continue
			$mol_test({ [ name ]: cases[ name ] })
		}

	}

}
