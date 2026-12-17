namespace $.$$ {

	/**
	 * Образец ячейки матрицы: клик переключает выбор,
	 * а состояние показывается атрибутом выбора на поверхности.
	 */
	export class $eve_app_page_themer_matrix_toggle extends $.$eve_app_page_themer_matrix_toggle {

		event_click( next?: Event ) {
			if( next?.defaultPrevented ) return
			this.selected( ! this.selected() )
			if( next ) next.preventDefault()
		}

	}

}
