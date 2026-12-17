namespace $.$$ {

	/**
	 * Abstract base class for single-selection option groups.
	 *
	 * Развитие: база `$eve_composite` даёт группам (tabs, segmented, radio)
	 * одну таб-остановку, roving tabindex (`option_tab_index*`) и стрелки/
	 * Home/End/typeahead. Клик пункта — `option_click*?event` (только по
	 * событию), «выбор следует за фокусом» — опцией `focus_select?` через
	 * `option_select*?event` ядра composite. Значение — **ключ** пункта.
	 */
	export class $eve_selection_single extends $.$eve_selection_single {

		options(): Record<string, string> {
			return {}
		}

		@$mol_mem
		value( next?: string ): string {
			return next ?? ''
		}

		@$mol_mem
		option_ids() {
			return Object.keys( this.options() )
		}

		@$mol_mem_key
		option_value( id: string ): string { return id }

		@$mol_mem_key
		option_label( id: string ): string { return this.options()[ id ] || id }

		@$mol_mem_key
		option_selected( id: string ): boolean { return this.value() === id }

		@ $mol_mem_key
		option_typeahead( id: string ): string {
			return this.option_label( id )
		}

		/** Выбор пункта (focus_select и клик): значение — ключ пункта. */
		@ $mol_mem_key
		option_select( id: string, event?: Event ) {
			if( id ) this.value( id )
			return event ?? null
		}

		@$mol_mem_key
		option_click( id: string, event?: Event ) {
			if( !event ) return null
			return this.option_select( id, event )
		}

	}

}
