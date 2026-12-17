namespace $.$$ {

	$mol_style_define( $eve_presence, {

		// Уходящее содержимое не перехватывает указатель, пока анимация не кончилась
		'[data-leave]': {
			'true': {
				pointerEvents: 'none',
			},
		},

	} )

}
