namespace $.$$ {

	export class $eve_radio_group extends $.$eve_radio_group {

		/** Имя группы: данные, а не зашитая производная (форма задаёт своё имя радиогруппы). */
		@ $mol_mem
		group_name( next?: string ): string {
			return next ?? `${ this }.${ this.value() }`
		}

		@$mol_mem
		override Options() {
			return this.option_ids().map( id => this.Option( id ) )
		}
	}

}





