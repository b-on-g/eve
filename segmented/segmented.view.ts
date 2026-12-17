namespace $.$$ {

	/**
	 * Сегментированный контрол с агрегирующей «пробой»: подложка, опции и
	 * плашка получают рецептуры из component bindings активной идентики
	 * ($eve_identity_part), а не зашиты литералами. Мнение unstyled-ядра —
	 * $eve_identity_part_defaults.segmented, бренд с собственными наборами
	 * (как Wildberries) перекрывает слот целиком.
	 */
	export class $eve_segmented extends $.$eve_segmented {

		@$mol_mem
		substrate_binding() {
			return $eve_identity_part( 'segmented', 'substrate' )
		}

		@$mol_mem
		plate_binding() {
			return $eve_identity_part( 'segmented', 'plate' )
		}

		@$mol_mem
		option_binding() {
			return $eve_identity_part( 'segmented', 'option' )
		}

		override substrate_color() {
			return this.substrate_binding().surface.color
		}

		override substrate_variant() {
			return this.substrate_binding().surface.variant
		}

		override plate_color() {
			return this.plate_binding().surface.color
		}

		override plate_variant() {
			return this.plate_binding().surface.variant
		}

		override option_color() {
			return this.option_binding().surface.color
		}

		override option_variant() {
			return this.option_binding().surface.variant
		}

		override option_label_text_role() {
			return this.option_binding().text ?? 'option_text'
		}

		@$mol_mem
		override segments() {
			return this.option_ids().map( id => this.Segment( id ) )
		}

		@$mol_mem
		override plate_width() {
			return `calc(100% / ${ this.option_ids().length })`
		}

		@$mol_mem
		override plate_inset_start() {
			return `calc(${ this.option_ids().indexOf( this.value() ) } * ${ this.plate_width() })`
		}

		/** DOM id сегмента — для фокус-поиска и `aria-activedescendant`. */
		@ $mol_mem_key
		override option_dom_id( id: string ): string {
			return this.Segment( id ).dom_id()
		}

		/** Фокус переносится на реальный узел сегмента. */
		focus_option( id: string ) {
			;( this.Segment( id ).dom_node() as HTMLElement ).focus()
		}

	}

}
