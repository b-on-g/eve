namespace $.$$ {

	/**
	 * Item registry core (Ariakit Collection / Reka Collection).
	 *
	 * Every list-like widget is a registry of items: keys (`option_key*`) resolved
	 * to `option_ids()` in DOM order (in $mol DOM order is the order of rendered
	 * rows, so the registry order is the single source of truth). Items carry two
	 * forms of disabled (see decisions/ariakit §5), typeahead text and 2D row key.
	 */
	export class $eve_collection extends $.$eve_collection {

		/** Stable public key of the item, defaults to its id. */
		@ $mol_mem_key
		option_key( id: string ): string {
			return id
		}

		/** Text used by typeahead search of `$eve_composite`. Defaults to the key. */
		@ $mol_mem_key
		option_typeahead( id: string ): string {
			return this.option_key( id )
		}

		/** Row key for 2D navigation (empty string for plain 1D lists). */
		@ $mol_mem_key
		option_row( id: string ): string {
			return ''
		}

		/** DOM id of the item node, used by `aria-activedescendant` and focus lookup. */
		@ $mol_mem_key
		option_dom_id( id: string ): string {
			return `${ this.dom_id() }/${ id }`
		}

		/** DOM order position of the item (-1 when unknown). */
		@ $mol_mem_key
		option_index( id: string ): number {
			return this.option_ids().indexOf( id )
		}

		/** First / last item of the registry in DOM order. */
		option_first() {
			return this.option_ids()[ 0 ] ?? ''
		}

		option_last() {
			const ids = this.option_ids()
			return ids[ ids.length - 1 ] ?? ''
		}

		/**
		 * Participates in arrow navigation.
		 * Native `disabled` items are skipped, `aria-disabled` ones keep focus.
		 */
		@ $mol_mem_key
		option_navigable( id: string ): boolean {
			return !this.option_disabled( id )
		}

		/** Can be chosen / activated: blocked in both disabled forms. */
		@ $mol_mem_key
		option_activatable( id: string ): boolean {
			return !this.option_disabled( id ) && !this.option_aria_disabled( id )
		}

	}

}
