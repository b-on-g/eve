namespace $.$$ {

	/**
	 * Жизненный цикл открытости (Ariakit Disclosure поверх Presence).
	 *
	 * Показ/скрытие идут через отменяемый запрос закрытия `hide_request?event`:
	 * обработчик может вызвать `event.preventDefault()` («вы уверены, что хотите
	 * закрыть?») — тогда слой остаётся открытым. Правило checkbox-каналов:
	 * уже пойманное (`defaultPrevented`) событие не обрабатывается повторно.
	 */
	export class $eve_openable extends $.$eve_openable {

		show( next?: Event ) {
			this.showed( true )
		}

		/** Закрытие по запросу: `hide_request?event` ветируется через `preventDefault`. */
		hide( next?: Event ) {

			const event = next ?? new this.$.$mol_dom_context.Event( 'hide_request', { cancelable: true } )

			// Как в checkbox: событие уже обработано — ничего не делаем
			if( event.defaultPrevented ) return

			this.hide_request( event )
			if( event.defaultPrevented ) return

			this.showed( false )

		}

		toggle( next?: Event ) {
			if( this.showed() ) this.hide( next )
			else this.show( next )
		}

		/** Взаимодействие вне слоя (клик/фокус): закрытие по опции `hide_on_outside_click`. */
		interact_outside( next?: Event ) {
			if( !next ) return
			if( next.defaultPrevented ) return
			if( !this.hide_on_outside_click() ) return
			this.hide( next )
		}

		escape_key( next: Event ) {
			return ( next as KeyboardEvent ).keyCode === $mol_keyboard_code.escape
		}

		override event_key_down( next?: Event ) {
			super.event_key_down( next )
			if( !next ) return
			if( next.defaultPrevented ) return
			if( !this.escape_key( next ) ) return
			if( !this.hide_on_escape() ) return
			this.hide( next )
		}

	}

}
