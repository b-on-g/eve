namespace $ {

	// Ключевые слоты `avatar_*( id )` без ключа не читаются ($mol_mem_key
	// требует id) — гоняются как диспетчеры пункта с probe-ключом.
	$eve_testing_props_suite( $eve_avatar_group, {
		handlers: [
			'avatar_name',
			'avatar_uri',
		],
		samples: {
			'avatar_name': 'probe',
			'avatar_uri': 'probe',
			'avatars': { a: 'Alice Smith', b: 'Bob Jones' },
			'group_aria_label': 'Team',
			'gap': '0.25rem',
		},
	} )

	$mol_test( {

		'avatar_group: stacked avatars come from the avatars dict'( $ ) {
			const view = $eve_testing_make( $eve_avatar_group, $, {
				avatars: ()=> ({ a: 'Alice Smith', b: 'Bob Jones' } ),
			} )
			$mol_assert_equal( view.avatar_ids(), [ 'a', 'b' ] )
			$mol_assert_equal( view.Avatars().length, 2 )
		},

	} )

}
