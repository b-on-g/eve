namespace $.$$ {

	const { rem, px } = $mol_style_unit

	$mol_style_define( $eve_app_page_components_surface, {

		Showcase_group: {
			gap: $mol_gap.block,
		},

		Group_grid: {
			display: 'grid',
			gridTemplateColumns: `11rem repeat(${ $eve_surface.STATE_MODIFIERS.length }, max-content)`,
			gap: [ rem( 0.5 ), rem( 1.25 ) ],
			alignItems: 'center',
			padding: $mol_gap.block,
		},

		Grid_empty: {
			background: { color: 'transparent' },
		},

		Grid_column_header: {
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			padding: $mol_gap.block,
		},

		Grid_row_header: {
			display: 'flex',
			justifyContent: 'flex-start',
			alignItems: 'center',
			padding: $mol_gap.block,
		},

		Grid_cell: {
			minHeight: rem( 3 ),
			minWidth: rem( 5.5 ),
			display: 'grid',
			placeItems: 'center',
			padding: [ rem( 0.5 ), rem( 1 ) ],
		},

	} )
}
