namespace $ {

	/**
	 * Negative control: silent test detachment must fail loudly.
	 * Guards that eve suite is actually wired into the runner bundle.
	 *
	 * Referencing core classes here is load-bearing: test bundler pulls
	 * `*.test.ts` only of modules in the dependency graph, so these
	 * references keep the cores and their suites in the run.
	 */
	$mol_test( {

		'eve: test suite is wired'( $ ) {

			const cores = [
				$eve_openable,
				$eve_presence,
				$eve_dismissable,
				$eve_focusable,
				$eve_popper,
			] as const

			for( const core of cores ) {
				$mol_assert_equal( typeof core, 'function' )
			}

			const names = $.$mol_test_all.map( test => test.name )

			const groups = [
				'conformance:',
				'action:',
				'toggle:',
				'button:',
				'checkbox:',
				'presence:',
				'openable:',
				'dismissable:',
				'focusable:',
				'popper:',
				'overlay:',
				'collection:',
				'composite:',
				'field:',
				'input:',
				'props:',
			]

			for( const group of groups ) {
				$mol_assert_equal( names.some( name => name.startsWith( group ) ), true )
			}

		},

		/**
		 * 100% property coverage: every shipped widget class must run
		 * `$eve_testing_props_suite` — a base test per each of its properties.
		 */
		'eve: every widget has property coverage'( $ ) {

			const uncovered: string[] = []

			for( const name in $ ) {

				if( !name.startsWith( '$eve_' ) ) continue
				if( name === '$eve_app' ) continue
				if( name.startsWith( '$eve_app_' ) ) continue
				if( name.startsWith( '$eve_testing_' ) ) continue
				if( /_(test|demo|make|safe|bad)/.test( name ) ) continue

				const klass = ( $ as any )[ name ]
				if( typeof klass !== 'function' ) continue
				if( !( klass.prototype instanceof $mol_view ) ) continue

				if( !$eve_testing_props_registry.has( klass.name ) ) {
					uncovered.push( name )
				}

			}

			$mol_assert_equal( uncovered, [] )

		},

	} )

}
