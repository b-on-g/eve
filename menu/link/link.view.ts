namespace $.$$ {

	/**
	 * Пункт меню навигации. Ссылка остаётся ссылкой (семантика, адрес и текущее
	 * состояние берутся от мол-овской части), но облик — поверхности Eve: покой и
	 * состояния роли читаются из токенов палитры, а не из мол-овских цветов.
	 */
	export class $eve_menu_link extends $.$eve_menu_link {

		@$mol_mem
		colors( next?: $eve_surface_color ): $eve_surface_color {
			return next ?? 'medium'
		}

		@$mol_mem
		size( next?: $eve_surface_size ): $eve_surface_size {
			return next ?? 'm'
		}

		/**
		 * Выбранный пункт меню: явный канал, иначе — ссылка, чей адрес совпал
		 * с состоянием страницы (текущий разворот каталога).
		 */
		@$mol_mem
		selected( next?: boolean | null ): boolean | null {
			if( next !== undefined ) return next
			return this.current()
		}

		override attr() {
			return {
				...super.attr(),
				eve_menu_link_color: this.colors(),
				eve_menu_link_size: this.size(),
				// Признак выбора общий для виджетов Eve, как в selection
				eve_selected: this.selected(),
			}
		}

	}

}
