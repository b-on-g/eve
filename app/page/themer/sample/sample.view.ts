namespace $.$$ {

	export class $eve_app_page_themer_sample extends $.$eve_app_page_themer_sample {

		// Тема применяется атрибутом на корне образца: так видно настройки темы вживую
		override attr() {
			return {
				... super.attr(),
				mol_theme: this.theme_attr(),
			}
		}

	}

}
