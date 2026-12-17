namespace $.$$ {

	/**
	 * Вкладки с панелями (WAI-ARIA APG Tabs): слева `$eve_tab_group`
	 * (tablist с roving tabindex и стрелками), справа — панель `$eve_tab_panel`
	 * активного разворота. Связка обоих направлений: у язычков —
	 * `aria-controls` на панель (`tab_panel_id`), у панели — `aria-labelledby`
	 * на активный язычок (`tab_label_id`).
	 */
	export class $eve_tab_container extends $.$eve_tab_container {

		@$mol_mem
		spread_ids() {
			return Object.keys( this.spreads() as any ) as readonly string[]
		}

		@$mol_mem_key
		Spread( id: string ) {
			const dict = this.spreads() as any as Record<string, $mol_view>
			return dict?.[ id ] ?? new this.$.$eve_surface()
		}

		spread_title( id: string ) { return id }

		@$mol_mem
		content() {
			const active = this.value()
			return active ? [ this.Spread( active ) ] : []
		}

		/** DOM id панели: одна панель на контейнер, ярлыки всех язычков ведут в неё. */
		@ $mol_mem_key
		option_panel_id( id: string ): string {
			return this.Content().dom_id()
		}

		/** Связь панели с активным язычком (`aria-labelledby`). */
		@ $mol_mem
		tab_label_id(): string {
			const value = this.value()
			return value ? this.Tabs().option_dom_id( value ) : ''
		}

	}

}
