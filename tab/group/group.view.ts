namespace $.$$ {

	/**
	 * Строй вкладок (WAI-ARIA APG Tabs): `role=tablist`, одна таб-остановка
	 * (roving tabindex), стрелки/Home/End/typeahead — из `$eve_composite`
	 * (база `$eve_selection_single`). Клик выбирает вкладку (`option_click*?event`),
	 * «выбор следует за фокусом» — опцией `focus_select?` (по умолчанию выключен:
	 * ручная активация — безопасный дефолт APG).
	 *
	 * Связь с панелью: `option_controls*( id )` — DOM id панели вкладки
	 * (контейнер `$eve_tab_container` заполняет его своим `Content`).
	 */
	export class $eve_tab_group extends $.$eve_tab_group {

		@$mol_mem
		override Options() {
			return this.option_ids().map( id => this.Option( id ) )
		}

		/** DOM id язычка — для `aria-labelledby` панели и фокус-поиска. */
		@ $mol_mem_key
		override option_dom_id( id: string ): string {
			return this.Option( id ).dom_id()
		}

		/** Фокус переносится на реальный узел язычка. */
		focus_option( id: string ) {
			;( this.Option( id ).dom_node() as HTMLElement ).focus()
		}

	}

}
