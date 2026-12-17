namespace $.$$ {

	/** Значение css-переменной для типизированных полей стилей. */
	const var_metric = ( name: string ): any => `var(${ name })`

	$mol_style_define( $eve_popper, {

		// Контент не выходит за свободное место на своей стороне (fitViewport)
		maxWidth: var_metric( '--eve_popper_available_width' ),
		maxHeight: var_metric( '--eve_popper_available_height' ),

	} )

}
