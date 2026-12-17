namespace $.$$ {

	export class $eve_checkbox_group extends $.$eve_checkbox_group {

		/** Доступное имя группы: данные, а не зашитая константа (может быть выставлено формой). */
		@ $mol_mem
		group_aria_label( next?: string ): string {
			return next ?? 'Options'
		}

		@$mol_mem
		override Options() {
			return this.option_ids().map( id => this.Option( id ) )
		}

	}

}
