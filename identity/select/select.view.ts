namespace $.$$ {

	/**
	 * Переключатель идентики бренда для витрины.
	 *
	 * Строго (правило «сторибук живёт в одной идентике»): выбор идентики
	 * закрепляет её за сессией; дернувший резолвер лочит её, и «живого»
	 * смешения брендов нет. Контракт `$eve_identity_ensure` остаётся
	 * fail-fast, а **клик по опции в закреплённой сессии не валит рендер**:
	 * вместо подсказки-ошибки опция даёт явное действие
	 * «Переключить на <бренд> →» (`Switch` в списке). Действие ведёт
	 * навигацией на адрес новой сессии `#!identity=<бренд>` — строго через
	 * `$mol_state_arg.link({ identity })` (URL аргументов пишется отложенно,
	 * поэтому не `value()` + reload).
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
				this.switch_name( '' )
				return next
			}

			return $eve_identity_session_name() ?? $eve_identity_mol.name

		}

		/** Клик по опции: в закреплённой сессии — явное действие, не падение рендера. */
		override event_select( id: string, event?: Event ) {

			try {
				super.event_select( id, event as MouseEvent )
			} catch( error: any ) {

				if( !( error instanceof $eve_identity_failure ) ) $mol_fail_hidden( error )

				// Строгость сохраняется: идентика сессии не меняется. Список
				// остаётся открытым — в нём видно действие переключения.
				this.switch_name( id )
				this.showed( true )

			}

			return event ?? null

		}

		/** Заголовок бренда-цели действия (пусто — действия нет). */
		switch_title() {
			const name = this.switch_name()
			const pack = this.packs().find( pack => pack.name === name )
			return pack ? pack.title : ''
		}

		/**
		 * Текст действия: локализуемый шаблон с именем бренда. Манифест-safe:
		 * мол-локаль при непереведённом ключе возвращает сам ключ — тогда
		 * показываем имя бренда, а не сырой ключ.
		 */
		switch_label() {
			const title = this.switch_title()
			if( !title ) return ''
			const template = this.switch_text()
			return template.includes( '{brand}' )
				? template.replace( '{brand}', title )
				: title
		}

		/** Адрес новой сессии с целевой идентикой (хеш-канон mol). */
		switch_href() {
			const name = this.switch_name()
			if( !name ) return ''
			return this.$.$mol_state_arg.link({ identity: name })
		}

		/** Действие «Переключить на <бренд> →»: навигация на адрес новой сессии. */
		switch_go( next?: Event ) {
			if( !next ) return null
			if( next.defaultPrevented ) return next
			const href = this.switch_href()
			if( !href ) return next
			this.switch_navigate( href )
			return next
		}

		/**
		 * Исполнение навигации: переход на ссылку аргументов + перезагрузка
		 * документа = новая сессия (identity/readme.md). Намеренно не
		 * `$mol_state_arg.value()`: запись URL там отложенная и перезагрузка
		 * её потеряла бы.
		 */
		switch_navigate( href: string ) {
			const location = this.$.$mol_dom_context.location
			location.href = href
			location.reload()
		}

		/** Действие показывается хвостом списка после запроса переключения. */
		override menu_content() {
			return [
				... super.menu_content(),
				...( this.switch_name() ? [ this.Switch() ] : [] ),
			]
		}

	}

}
