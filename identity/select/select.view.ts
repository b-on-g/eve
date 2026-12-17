namespace $.$$ {

	/**
	 * Переключатель идентики бренда для витрины.
	 *
	 * Строго (правило «сторибук живёт в одной идентике»): выбор идентики
	 * закрепляет её за сессией; повторное переключение в живой сессии —
	 * падение с подсказкой. Полное переключение бренда — новая сессия
	 * (пребилд/перезагрузка с `?identity=...`), см. identity/readme.md.
	 */
	export class $eve_identity_select extends $.$eve_identity_select {

		@$mol_mem
		packs() {
			// Явные ссылки держат паки в бандле и в порядке зависимостей
			return [ $eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries ]
		}

		@$mol_mem
		override options() {
			return this.packs().map( pack => pack.name )
		}

		override option_label( id: string ) {
			const pack = this.packs().find( pack => pack.name === id )
			return pack ? pack.title : id
		}

		override value( next?: string ): string {

			if( next ) {
				const pack = this.packs().find( pack => pack.name === next )
				if( !pack ) {
					throw new $eve_identity_failure( `Неизвестная идентика «${ next }».` )
				}
				$eve_identity_ensure( pack )
				return next
			}

			return $eve_identity_session_name() ?? $eve_identity_mol.name

		}

	}

}
