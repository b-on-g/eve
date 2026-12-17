namespace $.$$ {

	/**
	 * Каталог витрины: боковое меню `$mol_book2_catalog` поверх страницы Eve.
	 * Локальный патч для навигации: пункты разбиваются группами с мелкими
	 * неакцентными заголовками (`menu_group_of*` → `Menu_group*`, «разделитель»
	 * из TODO.md). При активном поисковом фильтре заголовки прячем: смешение
	 * отфильтрованных групп путает больше, чем помогает.
	 */
	export class $eve_app_page_sb_catalog extends $.$eve_app_page_sb_catalog {

		/** Имя группы пункта: пусто — пункт без заголовка группы. */
		menu_group_of( id: string ): string {
			return ''
		}

		/** Заголовок группы перед первым пунктом своей группы. */
		override Menu_group( id: string ): $eve_app_page_sb_menu_group {
			return super.Menu_group( id )
		}

		@ $mol_mem
		override menu_links() {

			const ids = this.spread_ids_filtered()

			if( this.menu_filter() ) return ids.map( id => this.Menu_item( id ) )

			const rows = [] as $mol_view[]
			let group: string | null = null

			for( const id of ids ) {
				const title = this.menu_group_of( id )
				if( title && title !== group ) rows.push( this.Menu_group( id ) )
				group = title || group
				rows.push( this.Menu_item( id ) )
			}

			return rows

		}

	}

}
