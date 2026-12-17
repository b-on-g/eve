namespace $.$$ {

	/**
	 * Панель вкладки (WAI-ARIA APG Tabs): `role=tabpanel`, `tabindex=0`,
	 * связь с язычком через `aria-labelledby` (id язычка — `label_id`).
	 * Содержимое — слот `content`; наружу несёт материал `$eve_surface`.
	 */
	export class $eve_tab_panel extends $.$eve_tab_panel {

		/** Пустая связь не выкладывается атрибутом. */
		label_id_valid() {
			return this.label_id() || null
		}

	}

}
