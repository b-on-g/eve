namespace $.$$ {

	/**
	 * Витрина текста. Семантические образцы — по ролям (переносимы между
	 * брендами); секция Brand scale динамически перечисляет КАТАЛОГ активной
	 * идентики — имена стилей строго из её пака.
	 */
	export class $eve_app_page_components_text extends $.$eve_app_page_components_text {

		@$mol_mem
		style_names() {
			return Object.keys( $eve_identity_active().text_styles )
		}

		@$mol_mem
		override style_rows() {
			return this.style_names().map( name => this.Style_row( name ) )
		}

		@$mol_mem_key
		style_variant( name: string ) {
			return name
		}

		@$mol_mem_key
		style_label( name: string ) {
			return name
		}

	}

}
