namespace $ {

	/** All nested views of a view tree, parents before children, each visited once. */
	function $eve_demo_views( root: $mol_view, seen = new Set< $mol_view >() ): $mol_view[] {
		if( seen.has( root ) ) return []
		seen.add( root )
		const out = [ root ]
		for( const item of root.sub() ) {
			if( item instanceof $mol_view ) out.push( ...$eve_demo_views( item, seen ) )
		}
		return out
	}

	function $eve_demo_page_make( klass: any, $: $ ) {
		const page = klass.make({ $ }) as $mol_view
		return page
	}

	/**
	 * Demo contract: every showcase page and every catalog spread must render
	 * without `mol_view_error`. Covers what a visitor would meet opening
	 * `test.html#!component=…` pages, but runs in node on every build.
	 * Heavy geometry checks stay in the browser (see AGENTS/testing.md).
	 */
	$mol_test( {

		'demo: every showcase page and spread renders without errors'( $ ) {

			const errors: string[] = []
			const pages: string[] = []

			// State arg links resolve against browser URL: default the mock up front
			$eve_testing_state_arg_safe( $ )

			for( const name in $ ) {

				if( !name.startsWith( '$eve_app_page_components_' ) ) continue
				if( name.endsWith( '_demo' ) ) continue

				const klass = ( $ as any )[ name ]
				if( typeof klass !== 'function' ) continue

				pages.push( name )

				let views = [] as $mol_view[]
				try {
					const page = $eve_demo_page_make( klass, $ )
					views = $eve_demo_views( page )
					// Pages without catalogs carry their showcases right in the body
					const node = page.dom_tree()
					const bad = node.querySelector( '[mol_view_error]' )
					if( bad ) errors.push( `${ name }: page render (${ bad.getAttribute( 'mol_view_error' ) })` )
				} catch( error: any ) {
					errors.push( `${ name }: ${ error?.message ?? error }` )
					continue
				}

				for( const view of views ) {

					if( !( view instanceof $mol_book2_catalog ) ) continue

					for( const id of view.spread_ids() ) {

						const param = view.param()

						try {
							$eve_testing_state_arg_safe( $, param ? param + '=' + id : '' )
							const spread = view.Spread( id ) as $mol_view
							const node = spread.dom_tree()
							const bad = node.querySelector( '[mol_view_error]' )
							if( bad ) errors.push( `${ name }: ${ param }=${ id } (${ bad.getAttribute( 'mol_view_error' ) })` )
						} catch( error: any ) {
							errors.push( `${ name }: ${ param }=${ id }: ${ error?.message ?? error }` )
						}

					}

				}

			}

			// A silent miss of the sweep itself is a fail: the corpus must be big
			$mol_assert_equal( pages.length > 5, true )
			$mol_assert_equal( errors, [] )

		},

		'demo: button catalog page renders'( $ ) {

			$eve_testing_state_arg_safe( $, 'button=overview' )

			const page = $eve_demo_page_make( $eve_app_page_components_button, $ )

			const node = page.dom_tree()

			$mol_assert_equal( node.querySelector( '[role=button]' ) !== null, true )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ) === null, true )

		},

		'demo: checkbox catalog page renders'( $ ) {

			$eve_testing_state_arg_safe( $, 'checkbox=bare' )

			const page = $eve_demo_page_make( $eve_app_page_components_checkbox, $ )

			const node = page.dom_tree()

			$mol_assert_equal( node.querySelector( '[role=checkbox]' ) !== null, true )
			$mol_assert_equal( node.querySelector( '[mol_view_error]' ) === null, true )

		},

		'demo: text samples page renders'( $ ) {

			$eve_testing_state_arg_safe( $, 'text=samples' )

			const page = $eve_demo_page_make( $eve_app_page_components_text, $ )
			page.dom_tree()

			const catalog = ( page as any ).Text_catalog() as $mol_book2_catalog

			$mol_assert_equal( catalog.spread_current() instanceof $mol_view, true )
			$mol_assert_equal(
				( catalog.spread_current() as $mol_view ).dom_node().querySelector( '[mol_view_error]' ),
				null,
			)

		},

		'demo: link playgroud page renders'( $ ) {

			$eve_testing_state_arg_safe( $, 'component=link' )

			const page = $eve_demo_page_make( $eve_app_page_components_link, $ )
			const node = page.dom_tree()

			$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )

		},

	} )

}
