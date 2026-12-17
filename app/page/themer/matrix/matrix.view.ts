namespace $.$$ {

	/** Ключи ячеек матрицы: приём × роль, в порядке каталога комбинаций */
	export const $eve_app_page_themer_matrix_cells = [
		'solid_primary', 'solid_secondary', 'solid_tertiary',
		'soft_primary', 'soft_secondary', 'soft_tertiary',
		'outline_primary', 'outline_secondary', 'outline_tertiary',
		'ghost_primary', 'ghost_secondary', 'ghost_tertiary',
		'text_primary', 'text_secondary', 'text_tertiary',
	] as const

	export type $eve_app_page_themer_matrix_cell_key = typeof $eve_app_page_themer_matrix_cells[ number ]

	/**
	 * Матрица комбинаций: приём × роль, у каждой ячейки пара
	 * обычного и выбранного состояний, как в каталоге гипотезы.
	 */
	export class $eve_app_page_themer_matrix extends $.$eve_app_page_themer_matrix {

		@$mol_mem
		override Cells() {
			return $eve_app_page_themer_matrix_cells.map( key => this.Cell( key ) )
		}

		// Приём ячейки: текстовый вариант здесь гомолог варианта plane
		cell_variant( key: $eve_app_page_themer_matrix_cell_key ): $eve_surface_variant {
			return key.split( '_' )[ 0 ] as $eve_surface_variant
		}

		cell_color( key: $eve_app_page_themer_matrix_cell_key ): $eve_surface_color {
			return key.split( '_' )[ 1 ] as $eve_surface_color
		}

		// Подпись образца: имя комбинации роль-приём, как в каталоге гипотезы
		// Текстовый вариант подписывается строкой plane: это его гомолог
		cell_label( key: $eve_app_page_themer_matrix_cell_key ): string {
			const variant = this.cell_variant( key )
			return `${ this.cell_color( key ) }-${ variant === 'text' ? 'plane' : variant }`
		}

	}

}
