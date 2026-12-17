namespace $ {

	/**
	 * Стек уровней оверлеев: глобальное поведение — синглтон-реестр (PLAN §2.5).
	 *
	 * * Escape действует только на верхний уровень (`topmost`).
	 * * Клик мимо раздаётся уровням сверху вниз; первый закрывшийся поглощает событие.
	 * * Уровни выше данного остаются активными при `inert` снаружи модалки.
	 */
	export class $eve_dismissable_stack {

		private static stack = [] as $eve_dismissable[]

		/** Открытые уровни снизу вверх. */
		static levels(): readonly $eve_dismissable[] {
			return this.stack
		}

		/** Верхний (последний открытый) уровень. */
		static top(): $eve_dismissable | null {
			return this.stack[ this.stack.length - 1 ] ?? null
		}

		static push( level: $eve_dismissable ) {
			this.pull( level )
			this.stack.push( level )
			this.hook( true )
		}

		static pull( level: $eve_dismissable ) {
			const index = this.stack.indexOf( level )
			if( index >= 0 ) this.stack.splice( index, 1 )
			if( this.stack.length === 0 ) this.hook( false )
		}

		/** Один глобальный слушатель кликов на все уровни (план §2.5: глобальное — плагины). */
		private static outside_bind = ( event: Event )=> {
			this.outside( event )
		}

		private static hooked = false

		private static hook( on: boolean ) {
			const doc = $mol_dom_context.document
			if( !doc ) return
			if( on === this.hooked ) return
			this.hooked = on
			if( on ) doc.addEventListener( 'pointerdown', this.outside_bind )
			else doc.removeEventListener( 'pointerdown', this.outside_bind )
		}

		/** Верхний ли уровень: только он закрывается по Escape. */
		static topmost( level: $eve_dismissable ) {
			return this.top() === level
		}

		/** Уровни выше данного: остаются интерактивными при inert-ности модалки. */
		static above( level: $eve_dismissable ): readonly $eve_dismissable[] {
			const index = this.stack.indexOf( level )
			return index < 0 ? [] : this.stack.slice( index + 1 )
		}

		/** Клик мимо: сверху вниз, закрывшийся уровень поглощает событие. */
		static outside( event: Event ) {
			for( const level of [ ... this.stack ].reverse() ) {
				if( event.defaultPrevented ) return
				level.interact_outside( event )
			}
		}

	}

}
