namespace $.$$ {

	export class $eve_app_page_themer_matrix_cell extends $.$eve_app_page_themer_matrix_cell {

		// Правый образец сразу выбран: в ячейке видны оба состояния рядом
		override Selected() {
			const obj = super.Selected()
			obj.selected( true )
			return obj
		}

	}

}
