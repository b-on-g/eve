namespace $ {

	// `$eve_theme_auto` — `$mol_plugin` без собственного DOM: узел берётся у
	// владельца, а в голом node владельца нет. Суит рендерит, поэтому в тестовой
	// обёртке плагин получает собственный элемент; сам виджет не меняется.
	const klass = class extends $eve_theme_auto {

		override dom_node_external( next?: Element ): Element {
			return next ?? this.$.$mol_dom_context.document.createElement( this.dom_name() )
		}

	}

	Object.defineProperty( klass, 'name', { value: '$eve_theme_auto' } )

	$eve_testing_props_suite( klass )

	$mol_test( {

		'theme_auto: preset resolves to its theme name'( $ ) {
			const preset = $eve_palette_theme_presets.find(
				theme => $eve_identity_theme_names().includes( theme.name )
			)
			const view = $eve_testing_make( $eve_theme_auto, $, { preset: ()=> preset!.name } )
			$mol_assert_equal( view.preset(), preset!.name )
			$mol_assert_equal( view.theme(), preset!.names[ 0 ] )
		},

		'theme_auto: without preset theme follows screen lights within identity'( $ ) {
			const allowed = $eve_palette_theme_presets.filter(
				theme => $eve_identity_theme_names().includes( theme.name )
			)
			const light_theme = allowed.find( theme => theme.mode === 'light' )!
			const dark_theme = allowed.find( theme => theme.mode === 'dark' )!

			const light_ctx = Object.create( $ ) as any
			light_ctx.$mol_lights = ()=> true
			const light = $eve_testing_make( $eve_theme_auto, light_ctx, { preset: ()=> '' } )
			$mol_assert_equal( light.theme(), light_theme.names[ 0 ] )

			const dark_ctx = Object.create( $ ) as any
			dark_ctx.$mol_lights = ()=> false
			const dark = $eve_testing_make( $eve_theme_auto, dark_ctx, { preset: ()=> '' } )
			$mol_assert_equal( dark.theme(), dark_theme.names[ 0 ] )
		},

	} )

}
