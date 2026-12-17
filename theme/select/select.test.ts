namespace $ {

	$eve_testing_props_suite( $eve_theme_select )

	$mol_test( {

		'theme_select: lists auto plus identity themes'( $ ) {
			const view = $eve_testing_make( $eve_theme_select, $ )
			$mol_assert_equal( view.options(), [ 'auto', ... $eve_identity_theme_names() ] )
		},

		'theme_select: labels come from the palette'( $ ) {
			const view = $eve_testing_make( $eve_theme_select, $ )
			$mol_assert_equal( view.option_label( 'auto' ), 'Auto' )
			$mol_assert_equal( view.option_label( '' ), 'Auto' )
			const name = $eve_identity_theme_names()[ 0 ]!
			const preset = $eve_palette_theme_presets.find( theme => theme.name === name )
			$mol_assert_equal( view.option_label( name ), preset ? preset.title : name )
		},

	} )

}
