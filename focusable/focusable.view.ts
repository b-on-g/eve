namespace $.$$ {

	/**
	 * Базовый слой фокусируемого элемента (Ariakit Focusable / Reka FocusScope).
	 *
	 * * `focus_visible?` — фокус «видим» только при клавиатурной навигации:
	 *   `:focus-visible` недоступен без реального браузера, поэтому модальность
	 *   ведётся явным каналом (последнее взаимодействие — клавиатура/указатель).
	 * * disabled в двух формах: нативный `disabled` (пропускается табом/стрелками)
	 *   или `aria-disabled` (элемент остаётся в порядке навигации — APG).
	 * * `focus_trap?` — ловушка фокуса (Tab зацикливается внутри `focus_items()`),
	 *   алгоритм цикла — чистая функция `$eve_focusable_cycle`.
	 */
	export class $eve_focusable extends $.$eve_focusable {

		/** Последнее взаимодействие — клавиатура (для детекта focus-visible). */
		@ $mol_mem
		nav_keys( next?: boolean ): boolean {
			return next ?? false
		}

		/** Элемент входит в порядок навигации: настоящий disabled — нет, aria-disabled — да. */
		nav_allowed() {
			return !this.disabled() || this.accessible_when_disabled()
		}

		tab_index() {
			return this.nav_allowed() ? 0 : -1
		}

		aria_disabled() {
			return this.disabled() && this.accessible_when_disabled()
		}

		disabled_native() {
			return this.disabled() && !this.accessible_when_disabled()
		}

		data_focus() {
			return this.focused()
		}

		data_focus_visible() {
			return this.focused() && this.focus_visible()
		}

		/** Фокусируемые потомки в DOM-порядке — элементы для ловушки фокуса. */
		focus_items(): HTMLElement[] {
			const node = this.dom_node()
			return [ ... node.querySelectorAll< HTMLElement >( '[tabindex], button, input, select, textarea, a[href]' ) ]
				.filter( item => !item.hasAttribute( 'disabled' ) && item.tabIndex !== -1 )
		}

		/** Ловушка фокуса: Tab переводит фокус по циклу внутри слоя. */
		trap_next( next?: Event ) {
			if( !next ) return
			if( !this.focus_trap() ) return

			const items = this.focus_items()
			if( items.length === 0 ) return

			const current = items.find( item => item === this.$.$mol_dom_context.document.activeElement ) ?? null
			const backward = ( next as KeyboardEvent ).shiftKey === true

			const moved = $eve_focusable_cycle( items, current, backward )
			if( !moved ) return

			next.preventDefault()
			moved.focus()
		}

		event_focus( next?: Event ) {
			if( !next ) return
			this.focus_visible( this.nav_keys() )
		}

		event_blur( next?: Event ) {
			if( !next ) return
			this.focus_visible( false )
		}

		event_pointer_down( next?: Event ) {
			if( !next ) return
			this.nav_keys( false )
			this.focus_visible( false )
		}

		event_key_down( next?: Event ) {
			if( !next ) return
			this.nav_keys( true )
			if( next.defaultPrevented ) return
			this.trap_next( next )
		}

	}

}
