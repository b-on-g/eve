namespace $.$$ {

	/**
	 * Слой, который «мимо не закрывают» (Ariakit Dialog modal / Reka DismissableLayer):
	 *
	 * * стек уровней `$eve_dismissable_stack` — Escape и клик мимо действуют по одному слою;
	 * * `modal?` — снаружи ставится `inert`, уровни выше остаются интерактивными;
	 * * `hide_request?event` (у `$eve_openable`) — отменяемое закрытие;
	 * * `focus_return?` — фокус возвращается триггеру, с которого слой открыли.
	 */
	export class $eve_dismissable extends $.$eve_dismissable {

		@ $mol_mem
		override trigger( next?: HTMLElement | null ): HTMLElement | null {
			return super.trigger( next ) ?? null
		}

		/** Верхний ли слой в стеке: только верхний реагирует на Escape. */
		level_top() {
			return $eve_dismissable_stack.topmost( this )
		}

		override showed( next?: boolean ) {
			const prev = super.showed()
			if( next !== undefined && next !== prev ) {
				if( next ) this.level_open()
				else this.level_close()
			}
			return super.showed( next )
		}

		level_open() {
			$eve_dismissable_stack.push( this )
			this.focus_keep()
			this.inert_apply( true )
		}

		level_close() {
			$eve_dismissable_stack.pull( this )
			this.inert_apply( false )
			this.focus_back()
		}

		/** Запоминаем фокус перед открытием — он же триггер возврата. */
		focus_keep() {
			if( !this.focus_return() ) return
			if( this.trigger() ) return
			const active = this.$.$mol_dom_context.document.activeElement
			if( active instanceof this.$.$mol_dom_context.HTMLElement ) this.trigger( active )
		}

		/** Возврат фокуса триггеру после закрытия (Ariakit: фокус — к disclosure). */
		focus_back() {
			if( !this.focus_return() ) return
			const trigger = this.trigger()
			this.trigger( null )
			if( trigger ) trigger.focus()
		}

		/** `inert` для всего снаружи слоя (кроме уровней выше по стеку). */
		inert_apply( next: boolean ) {
			if( !this.modal() ) return

			const node = this.dom_node()
			const parent = node.parentNode
			if( !parent ) return

			const levels = $eve_dismissable_stack.above( this )

			for( const item of Array.from( parent.children ) ) {
				if( item === node ) continue
				if( levels.some( level => level.dom_node().contains( item ) ) ) continue
				if( next ) item.setAttribute( 'inert', '' )
				else item.removeAttribute( 'inert' )
			}
		}

		/** Клик мимо: только вне слоя, и закрытый уровень поглощает событие. */
		override interact_outside( next?: Event ) {
			if( !next ) return
			if( next.defaultPrevented ) return
			if( !this.outside( next.target ) ) return
			super.interact_outside( next )
			if( !this.showed() ) next.preventDefault()
		}

		/** Живёт ли цель события вне слоя. */
		outside( target: EventTarget | null ) {
			if( !target ) return true
			if( !( target instanceof this.$.$mol_dom_context.Node ) ) return true
			return !this.dom_node().contains( target )
		}

		override event_key_down( next?: Event ) {
			// Escape закрывает только верхний уровень стека
			if( next && !next.defaultPrevented && this.escape_key( next ) && !this.level_top() ) return
			super.event_key_down( next )
		}

		escape_key( next: Event ) {
			return ( next as KeyboardEvent ).keyCode === $mol_keyboard_code.escape
		}

		override destructor() {
			$eve_dismissable_stack.pull( this )
			super.destructor()
		}

	}

}
